<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Docente;
use App\Models\RegistroHorario;
use App\Models\Usuario;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class DocenteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $docentes = Docente::orderBy('estado', 'asc')->orderBy('created_at', 'desc')->paginate(6);
            if ($docentes->isEmpty()) {
                return response()->json(['message' => 'No se encontraron docentes'], 404);
            }
            return response()->json($docentes);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los docentes', 'details' => $e->getMessage()], 500);
        }
    }


    public function getDocentesForUser()
    {
        try {
            $docentes = Docente::orderBy('estado', 'asc')->orderBy('created_at', 'desc')->get();
            if ($docentes->isEmpty()) {
                return response()->json(['message' => 'No se encontraron docentes'], 404);
            }
            return response()->json($docentes);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los docentes', 'details' => $e->getMessage()], 500);
        }
    }

    public function cursos($id_usuario)
    {
        try {
            $docente = Docente::with(['horarios.curso'])->where('id_usuario', $id_usuario)->firstOrFail();
            return response()->json([
                'docente' => $docente->nombre . ' ' . $docente->apellido,
                'cursos' => $docente->horarios->map(function ($horario) {
                    return [
                        'id_horario' => $horario->id_horario,
                        'curso' => $horario->curso->nombre,
                        'dia' => $horario->dia,
                        'hora_inicio' => $horario->hora_inicio,
                        'hora_fin' => $horario->hora_fin,
                        'modalidad' => $horario->modalidad,
                        'estado' => $horario->estado,
                    ];
                }),
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los cursos del docente', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'nombre' => 'required|max:100',
                'apellido' => 'required|max:100',
                'email' => 'required|max:255|unique:docentes',
                'biografia' => 'required',
                'grado_academico' => 'required|max:20',
                'dni' => 'required|max:11|unique:docentes',
                'telefono' => 'required|max:10',
                'cumpleanios' => 'required|date',
                'contrato' => 'required|max:100|in:Contratado,Planta',
                'estado' => 'required|boolean',
            ]);

            //errores personalizados
            if ($validator->fails()) {
                $messages = $validator->errors()->all();
                return response()->json(['errors' => $messages], 400);
            }

            DB::beginTransaction();

            $usuarioEstado = $request->estado ? 'inactivo' : 'activo';

            // Crear el usuario
            $usuario = Usuario::create([
                'nombre' => $request->nombre,
                'apellido' => $request->apellido,
                'correo' => $request->email,
                'dni' => $request->dni,
                'estado' => $usuarioEstado,
                'rol' => 'docente', // Asignar el rol docente
            ]);

            $docente = Docente::create([
                'id_usuario' => $usuario->id_usuario,
                'nombre' => $request->nombre,
                'apellido' => $request->apellido,
                'email' => $request->email,
                'dni' => $request->dni,
                'telefono' => $request->telefono,
                'cumpleanios' => $request->cumpleanios,
                'biografia' => $request->biografia,
                'grado_academico' => $request->grado_academico,
                'contrato' => $request->contrato,
                'estado' => $request->estado,
            ]);

            DB::commit();
            return response()->json($docente, 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Error al crear el docente', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $docente = Docente::find($id);
            if (!$docente) {
                return response()->json('Docente no encontrado', 404);
            }
            return response()->json($docente);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener el docente', 'details' => $e->getMessage()], 500);
        }
    }




    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        try {
            $docente = Docente::find($id);

            if (!$docente) {
                return response()->json('Docente no encontrado', 404);
            }

            $validator = Validator::make($request->all(), [
                'nombre' => 'sometimes|required|max:100',
                'apellido' => 'sometimes|required|max:100',
                'email' => 'sometimes|required|max:255|unique:docentes,email,' . $id . ',id_docente',
                'biografia' => 'sometimes|required',
                'grado_academico' => 'sometimes|required|max:20',
                'dni' => 'sometimes|required|max:11|unique:docentes,dni,' . $id . ',id_docente',
                'telefono' => 'sometimes|required|max:10',
                'cumpleanios' => 'sometimes|required|date',
                'contrato' => 'sometimes|required|max:100|in:Contratado,Planta',
                'estado' => 'sometimes|required|boolean',
            ]);

            if ($validator->fails()) {
                $errors = $validator->errors();
                $messages = [];

                if ($errors->has('nombre')) {
                    $messages[] = 'El nombre es obligatorio y no debe exceder los 100 caracteres.';
                }
                if ($errors->has('apellido')) {
                    $messages[] = 'El apellido es obligatorio y no debe exceder los 100 caracteres.';
                }
                if ($errors->has('email')) {
                    $messages[] = 'El email es obligatorio, no debe exceder los 255 caracteres y debe ser único.';
                }
                if ($errors->has('biografia')) {
                    $messages[] = 'La biografía es obligatoria.';
                }
                if ($errors->has('grado_academico')) {
                    $messages[] = 'El grado académico es obligatorio y no debe exceder los 20 caracteres.';
                }
                if ($errors->has('dni')) {
                    $messages[] = 'El DNI es obligatorio y no debe exceder los 11 caracteres y debe ser único.';
                }
                if ($errors->has('telefono')) {
                    $messages[] = 'El teléfono es obligatorio y no debe exceder los 10 caracteres.';
                }
                if ($errors->has('cumpleanios')) {
                    $messages[] = 'La fecha de cumpleaños es obligatoria y debe ser una fecha válida.';
                }
                if ($errors->has('estado')) {
                    $messages[] = 'El estado es obligatorio y debe ser un valor booleano.';
                }
                if ($errors->has('contrato')) {
                    $messages[] = 'El contrato es obligatorio y debe ser uno de los valores: Contratado, Planta.';
                }

                return response()->json(['errors' => $messages], 400);
            }

            $docente->update($validator->validated());
            return response()->json($docente);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar el docente', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $docente = Docente::find($id);

            if (!$docente) {
                return response()->json('Docente no encontrado', 404);
            }

            $docente->estado = true;
            $docente->save();

            return response()->json(['message' => 'Estado del docente cambiado correctamente']);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al cambiar el estado del docente', 'details' => $e->getMessage()], 500);
        }
    }

    public function showDocentesActivos()
    {
        try {
            // Obtener docentes activos, asumiendo que false representa activos
            $docentes = Docente::where('estado', false)->get();

            // Si no se encontraron docentes, retorna un arreglo vacío con código 200
            if ($docentes->isEmpty()) {
                return response()->json(['message' => 'No se encontraron docentes activos', 'data' => []], 200);
            }

            return response()->json(['data' => $docentes], 200);
        } catch (\Exception $e) {
            // Captura de errores y retorno de mensaje de error
            return response()->json([
                'error' => 'Error al obtener los docentes activos',
                'details' => $e->getMessage()
            ], 500);
        }
    }

    /**
     ** Estadísticas de docentes
     */

    public function getDocentesPorGrado()
    {
        try {
            $data = Docente::select('grado_academico', DB::raw('count(*) as total'))
                ->groupBy('grado_academico')
                ->get();

            $result = $data->map(function ($item) {
                return [
                    'grado_academico' => $item->grado_academico,
                    'total' => $item->total
                ];
            });

            return response()->json($result, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las estadísticas de docentes por grado académico', 'details' => $e->getMessage()], 500);
        }
    }

    public function getDocentesPorContrato()
    {
        try {
            $data = Docente::select('contrato', DB::raw('count(*) as total'))
                ->groupBy('contrato')
                ->get();

            $result = $data->map(function ($item) {
                return [
                    'contrato' => $item->contrato,
                    'total' => $item->total
                ];
            });

            return response()->json($result, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las estadísticas de docentes por contrato', 'details' => $e->getMessage()], 500);
        }
    }

    //funcion para obtener 
    public function getRegistroHorarios($idDocente)
    {
        // Buscar el docente por su ID
        $docente = Docente::find($idDocente);

        if (!$docente) {
            return response()->json(['message' => 'Docente no encontrado'], 404);
        }

        // Obtener los registros de los horarios relacionados con este docente
        $registros = RegistroHorario::whereHas('horario', function ($query) use ($idDocente) {
            // Filtrar los horarios por el id_docente
            $query->where('id_docente', $idDocente);
        })
            ->with('horario') // Cargar la relación de horario
            ->get()
            ->map(function ($registro) {
                return [
                    'curso' => $registro->horario->curso->nombre, // Asegúrate de tener la relación 'curso' en el modelo Horario
                    'fecha_registro' => $registro->fecha_registro, // Fecha en formato 'Y-m-d'
                    'hora_entrada' => $registro->hora_entrada ? $registro->hora_entrada : null,
                    'hora_salida' => $registro->hora_salida ? $registro->hora_salida : null,
                    'estado' => $registro->estado,
                    'semana' => $registro->semana,
                ];
            });

        // Estructura de la respuesta
        return response()->json([
            'docente' => $docente->nombre . ' ' . $docente->apellido, // Concatenar nombre y apellido del docente
            'registros' => $registros,
        ]);
    }
}
