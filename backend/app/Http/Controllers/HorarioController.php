<?php

namespace App\Http\Controllers;

use App\Events\HorarioActualizado;
use App\Models\Horario;
use App\Models\RegistroHorario;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class HorarioController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Horario::with(['aula', 'docente', 'semestre', 'curso.programa'])->orderBy('hora_inicio', 'asc');

        // Aplicar filtro de búsqueda
        if ($request->has('search') && $request->has('field')) {
            $field = $request->input('field');
            $search = $request->input('search');

            $query->where($field, 'like', '%' . $search . '%');
        }

        // Paginación después del filtrado
        $horarios = $query->paginate(6);

        if ($horarios->isEmpty()) {
            return response()->json(['message' => 'No se encontraron horarios.'], 404);
        }
        return response()->json($horarios, 200);
    }

    public function getHorarioForUser()
    {
        try {
            $horarios = Horario::with(['aula', 'docente', 'semestre', 'curso.programa'])
                ->orderBy('hora_inicio', 'asc')
                ->get();

            if ($horarios->isEmpty()) {
                return response()->json(['message' => 'No se encontraron horarios.'], 404);
            }

            return response()->json($horarios, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }


    public function obtenerHorariosActualizados(Request $request)
    {

        $carbon = Carbon::now('America/Lima');

        // Mapeo de días en inglés a español
        $diasMapeados = [
            'Sunday' => 'domingo',
            'Monday' => 'lunes',
            'Tuesday' => 'martes',
            'Wednesday' => 'miercoles',
            'Thursday' => 'jueves',
            'Friday' => 'viernes',
            'Saturday' => 'sabado',
        ];

        // Obtener el día actual en inglés y mapearlo al español
        $diaEnIngles = $carbon->format('l'); // Obtén el día actual en inglés   
        $diaEnEspanol = $diasMapeados[$diaEnIngles]; // Traduce al español

        // Obtén la marca de tiempo opcional
        $lastUpdated = $request->input('last_updated');

        // Filtra los horarios por día actual y posibles cambios desde lastUpdated

        $query = Horario::where('dia', $diaEnEspanol);
        $query->with(['aula', 'docente', 'semestre', 'curso']);
        $query->orderBy('hora_inicio', 'asc'); // Ordenar por hora_inicio en ascendente

        if ($lastUpdated) {
            $query->where('updated_at', '>', $lastUpdated);
        }

        $horarios = $query->paginate(6);

        // Retorna los horarios y la última marca de tiempo
        return response()->json([
            'data' => $horarios,
            'lastUpdated' => Carbon::now()->toISOString(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validateData = Validator::make($request->all(), [
            'dia' => 'required|string|in:Lunes,Martes,Miercoles,Jueves,Viernes,Sabado,Domingo',
            'hora_inicio' => 'required|date_format:H:i:s|before:hora_fin',
            'hora_fin' => 'required|date_format:H:i:s|after:hora_inicio',
            'link_meet' => 'nullable|string|max:255',
            'id_aula' => 'nullable|integer|exists:aulas,id_aula',
            'id_curso' => 'required|integer|exists:cursos,id_curso',
            'id_docente' => 'required|integer|exists:docentes,id_docente',
            'id_semestre' => 'required|integer|exists:semestres,id_semestre',
            'estado' => 'required|string|in:pendiente,en_curso,finalizado',
            'modalidad' => 'required|string|in:presencial,virtual',
        ]);

        if ($validateData->fails()) {
            return response()->json(['errors' => $validateData->errors()->all()], 400);
        }

        $data = $validateData->validated();

        // ✅ Validación adicional si modalidad es presencial
        if ($data['modalidad'] === 'presencial') {
            if (!$data['id_aula']) {
                return response()->json(['error' => 'El campo id_aula es obligatorio en modalidad presencial.'], 422);
            }

            $conflicto = Horario::where('dia', $data['dia'])
                ->where('id_semestre', $data['id_semestre'])
                ->where('id_aula', $data['id_aula'])
                ->where(function ($query) use ($data) {
                    $query->whereBetween('hora_inicio', [$data['hora_inicio'], $data['hora_fin']])
                        ->orWhereBetween('hora_fin', [$data['hora_inicio'], $data['hora_fin']])
                        ->orWhere(function ($q) use ($data) {
                            $q->where('hora_inicio', '<', $data['hora_inicio'])
                                ->where('hora_fin', '>', $data['hora_fin']);
                        });
                })
                ->exists();

            if ($conflicto) {
                return response()->json(['error' => 'Ya existe un horario presencial en esa aula para ese rango de horas.'], 409);
            }
        }

        try {
            $horario = Horario::create($data);
            return response()->json($horario, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Ocurrió un error inesperado.'], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $horario = Horario::with(['aula', 'docente', 'semestre', 'curso'])->find($id);
        if ($horario === null) {
            return response()->json(['message' => 'Horario no encontrado.'], 404);
        }
        return response()->json($horario, 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $horario = Horario::find($id);
        if (!$horario) {
            return response()->json(['message' => 'Horario no encontrado.'], 404);
        }

        $validateData = Validator::make($request->all(), [
            'dia' => 'sometimes|required|string|in:Lunes,Martes,Miercoles,Jueves,Viernes,Sabado,Domingo',
            'hora_inicio' => 'sometimes|required|date_format:H:i:s',
            'hora_fin' => 'sometimes|required|date_format:H:i:s|after:hora_inicio',
            'link_meet' => 'sometimes|nullable|string|max:255',
            'id_aula' => 'sometimes|nullable|integer|exists:aulas,id_aula',
            'id_curso' => 'sometimes|required|integer|exists:cursos,id_curso',
            'id_docente' => 'sometimes|required|integer|exists:docentes,id_docente',
            'id_semestre' => 'sometimes|required|integer|exists:semestres,id_semestre',
            'estado' => 'sometimes|required|string|in:pendiente,en_curso,finalizado',
            'modalidad' => 'sometimes|required|string|in:presencial,virtual',
        ]);

        if ($validateData->fails()) {
            return response()->json(['errors' => $validateData->errors()->all()], 400);
        }

        try {
            $data = $validateData->validated();

            // Mezclar datos originales y actualizados para validación completa
            $merged = array_merge($horario->toArray(), $data);

            // Validación de conflicto solo si es presencial
            if (($merged['modalidad'] ?? $horario->modalidad) === 'presencial') {
                if (empty($merged['id_aula'])) {
                    return response()->json(['error' => 'El campo id_aula es obligatorio en modalidad presencial.'], 422);
                }

                $conflicto = Horario::where('id_horario', '!=', $horario->id_horario)
                    ->where('dia', $merged['dia'])
                    ->where('id_semestre', $merged['id_semestre'])
                    ->where('id_aula', $merged['id_aula'])
                    ->where(function ($query) use ($merged) {
                        $query->whereBetween('hora_inicio', [$merged['hora_inicio'], $merged['hora_fin']])
                            ->orWhereBetween('hora_fin', [$merged['hora_inicio'], $merged['hora_fin']])
                            ->orWhere(function ($q) use ($merged) {
                                $q->where('hora_inicio', '<', $merged['hora_inicio'])
                                    ->where('hora_fin', '>', $merged['hora_fin']);
                            });
                    })
                    ->exists();

                if ($conflicto) {
                    return response()->json(['error' => 'Ya existe un horario presencial en esa aula para ese rango de horas.'], 409);
                }
            }

            // Registrar cambios de estado (si viene incluido)
            if (isset($data['estado'])) {
                $registroData = [
                    'id_horario' => $horario->id_horario,
                    'estado' => $data['estado'],
                    'fecha_registro' => now()->setTimezone('America/Lima'),
                    'semana' => now()->weekOfYear,
                ];

                if ($data['estado'] === 'en_curso') {
                    $registroData['hora_entrada'] = now()->setTimezone('America/Lima');
                } elseif ($data['estado'] === 'finalizado') {
                    $registroData['hora_salida'] = now()->setTimezone('America/Lima');
                }

                RegistroHorario::create($registroData);
            }

            $horario->update($data);
            return response()->json($horario, 200);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Error inesperado',
                'details' => $e->getMessage()
            ], 500);
        }
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $horario = Horario::find($id);
        if ($horario === null) {
            return response()->json(['message' => 'Horario no encontrado.'], 404);
        }

        try {
            $horario->delete();
            return response()->json(['message' => 'Horario eliminado.'], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function showHorarioPublic($dia = null)
    {
        try {
            $dia = $dia ?? now()->locale('es')->dayName;

            $horarios = Horario::with(['aula', 'docente', 'semestre', 'curso'])
                ->where('dia', $dia)
                ->orderBy('hora_inicio', 'asc')
                ->paginate(10);

            if ($horarios->isEmpty()) {
                return response()->json(['message' => 'No se encontraron horarios.'], 404);
            }

            return response()->json($horarios, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /*
        Estadisitcas para el horario
    */

    public function getTopDocentesConMasCargaHorario()
    {
        try {
            $data = Horario::select('id_docente', DB::raw('SUM(TIMESTAMPDIFF(HOUR, hora_inicio, hora_fin)) as total_horas'))
                ->groupBy('id_docente')
                ->with('docente:id_docente,nombre,apellido')
                ->orderBy('total_horas', 'desc')
                ->limit(5)
                ->get();

            $result = $data->map(function ($item) {
                return [
                    'docente' => $item->docente->nombre . ' ' . $item->docente->apellido,
                    'total_horas' => $item->total_horas,
                ];
            });

            return response()->json($result, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
