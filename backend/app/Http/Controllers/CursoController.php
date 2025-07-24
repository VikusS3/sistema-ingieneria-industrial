<?php

namespace App\Http\Controllers;

use App\Exports\CursosExport;
use App\Models\Curso;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class CursoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $cursos = Curso::with('programa', 'delegado')->orderBy('created_at', 'desc')->paginate(8);
            if ($cursos->isEmpty()) {
                return response()->json(['message' => 'No se encontraron cursos.'], 404);
            }
            return response()->json($cursos, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener los cursos.', 'error' => $e->getMessage()], 500);
        }
    }

    public function getCursoForUser()
    {
        try {
            $cursos = Curso::with('programa', 'delegado')->orderBy('created_at', 'desc')->get();
            if ($cursos->isEmpty()) {
                return response()->json(['message' => 'No se encontraron cursos.'], 404);
            }
            return response()->json($cursos, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener los cursos.', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nombre' => 'required|string',
            'ciclo' => 'required|string',
            'seccion' => 'required|string',
            'creditaje' => 'required|integer',
            'id_programa' => 'required|integer',
            'id_delegado' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        try {
            $curso = Curso::create($validator->validated());
            return response()->json($curso, 201);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al crear el curso.', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $curso = Curso::with('programa', 'delegado')->find($id);
            if (!$curso) {
                return response()->json('Curso no encontrado.', 404);
            }
            return response()->json($curso, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener el curso.', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $curso = Curso::find($id);
        if (!$curso) {
            return response()->json('Curso no encontrado.', 404);
        }

        $validator = Validator::make($request->all(), [
            'nombre' => 'sometimes|required|string',
            'ciclo' => 'sometimes|required|string',
            'seccion' => 'sometimes|required|string',
            'creditaje' => 'sometimes|required|integer',
            'id_programa' => 'sometimes|required|integer',
            'id_delegado' => 'sometimes|required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        try {
            $curso->update($validator->validated());
            return response()->json($curso, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al actualizar el curso.', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $curso = Curso::find($id);
        if (!$curso) {
            return response()->json('Curso no encontrado.', 404);
        }
        try {
            $curso->delete();
            return response()->json('Curso eliminado.', 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al eliminar el curso.', 'error' => $e->getMessage()], 500);
        }
    }

    public function showAll()
    {
        try {
            $cursos = Curso::with('programa', 'delegado')->get();
            if ($cursos->isEmpty()) {
                return response()->json(['message' => 'No se encontraron cursos.'], 404);
            }
            return response()->json($cursos, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener los cursos.', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * Exporta los cursos a un archivo Excel.
     *
     * @param Request $request
     * @param int $semestre El semestre (1 o 2)
     * @return \Symfony\Component\HttpFoundation\BinaryFileResponse
     */
    public function export(Request $request)
    {
        $semestre = $request->query('semestre');

        // Validar que el semestre sea 1 o 2
        $semestre = in_array($semestre, [1, 2]) ? $semestre : ((int)date('n') <= 6 ? 1 : 2);

        $filename = 'cursos_' . date('Y') . '_s' . $semestre . '.xlsx';

        return Excel::download(new CursosExport($semestre), $filename);
    }

    /*
        *Estadisticas de cursos
    */

    public function getCursoPorPrograma()
    {
        try {
            $data = Curso::select('id_programa', DB::raw('count(*) as total'))
                ->groupBy('id_programa')
                ->with('programa:id_programa,codigo')
                ->get();

            $result = $data->map(fn($item) => [
                'programa' => $item->programa->codigo,
                'total' => $item->total
            ]);

            return response()->json($result, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener los cursos.', 'error' => $e->getMessage()], 500);
        }
    }

    public function getCursoPorDelegado()
    {
        try {
            $data = Curso::select('id_delegado', DB::raw('count(*) as total'))
                ->groupBy('id_delegado')
                ->with('delegado:id_delegado,nombre')
                ->get();

            // $result = $data->map(function ($item) {
            //     return [
            //         'delegado' => $item->delegado->nombre,
            //         'total' => $item->total
            //     ];
            // });
            $result = $data->map(function ($item) {
                $nombreCompleto = explode(' ', $item->delegado->nombre);
                $primerNombre = $nombreCompleto[0];
                $primerApellido = isset($nombreCompleto[1]) ? $nombreCompleto[1] : '';
                $inicialApellido = $primerApellido ? substr($primerApellido, 0, 1) . '.' : '';
                return [
                    'delegado' => $primerNombre . ' ' . $inicialApellido,
                    'total' => $item->total
                ];
            });

            return response()->json($result, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener los cursos.', 'error' => $e->getMessage()], 500);
        }
    }
}
