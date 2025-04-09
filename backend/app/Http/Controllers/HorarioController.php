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
            'id_aula' => 'required|integer',
            'id_curso' => 'required|integer',
            'id_docente' => 'required|integer',
            'id_semestre' => 'required|integer',
            'estado' => 'required|string|in:pendiente,en_curso,finalizado',
            'modalidad' => 'required|string|in:presencial,virtual',
        ]);

        // Si la validación falla mostrar errores personalizados
        if ($validateData->fails()) {
            $errors = $validateData->errors()->all();
            return response()->json(['errors' => $errors], 400);
        }


        try {
            $horario = Horario::create($validateData->validate());
            return response()->json($horario, 201);
        } catch (\Illuminate\Database\QueryException $e) {
            // Verificar si la excepción es causada por la restricción única
            if ($e->getCode() == "23000") { // Código SQLSTATE para errores de restricción
                return response()->json([
                    'error' => 'Ya existe un horario para la misma aula, día, y hora dentro del mismo semestre.'
                ], 409); // Código HTTP 409 para conflictos
            }

            // Devolver otros errores de base de datos genéricos
            return response()->json(['error' => 'Error al guardar el horario. Por favor, inténtelo de nuevo.'], 500);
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
        if ($horario === null) {
            return response()->json(['message' => 'Horario no encontrado.'], 404);
        }

        $validateData = Validator::make($request->all(), [
            'dia' => 'sometimes|required|string|in:Lunes,Martes,Miercoles,Jueves,Viernes,Sabado,Domingo',
            'hora_inicio' => 'sometimes|required|date_format:H:i:s',
            'hora_fin' => 'sometimes|required|date_format:H:i:s|after:hora_inicio',
            'link_meet' => 'sometimes|nullable|string|max:255',
            'id_aula' => 'sometimes|required|integer',
            'id_curso' => 'sometimes|required|integer',
            'id_docente' => 'sometimes|required|integer',
            'id_semestre' => 'sometimes|required|integer',
            'estado' => 'sometimes|required|string|in:pendiente,en_curso,finalizado',
            'modalidad' => 'sometimes|required|string|in:presencial,virtual',
        ]);

        if ($validateData->fails()) {
            $errors = $validateData->errors()->all();
            return response()->json(['errors' => $errors], 400);
        }

        try {
            $data = $validateData->validate();

            // Registrar cambios en la tabla 'registro_horarios'
            $registroData = [
                'id_horario' => $horario->id_horario,
                'estado' => $data['estado'],
                'fecha_registro' => now()->setTimezone('America/Lima'), // Guardar la fecha de registro
                'semana' => now()->weekOfYear, // Guardar el número de la semana
            ];

            // Si el estado es "en_curso", registrar la hora de entrada
            if ($data['estado'] === 'en_curso') {
                $registroData['hora_entrada'] = now()->setTimezone('America/Lima');
            }

            // Si el estado es "finalizado", registrar la hora de salida
            if ($data['estado'] === 'finalizado') {
                $registroData['hora_salida'] = now()->setTimezone('America/Lima');
            }

            // Crear el registro de la marcación
            RegistroHorario::create($registroData);

            // Actualizar el horario
            $horario->update($data);
            return response()->json($horario, 201);
        } catch (\Illuminate\Database\QueryException $e) {

            // Verificar si la excepción es causada por la restricción única
            if ($e->getCode() == "23000") {
                return response()->json([
                    'error' => 'Ya existe un horario para la misma aula, día, y hora dentro del mismo semestre.'
                ], 409); // Código HTTP 409 para conflictos
            }


            return response()->json(['error' => 'Error al guardar el horario. Por favor, inténtelo de nuevo.'], 500);
        } catch (\Exception $e) {

            return response()->json(['error' => 'Error inesperado', 'details' => $e->getMessage()], 500);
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

    public function getCargaHorarioDocente()
    {
        try {
            $data = Horario::select('id_docente', DB::raw('SUM(TIMESTAMPDIFF(HOUR, hora_inicio, hora_fin)) as total_horas'))
                ->groupBy('id_docente')
                ->with('docente:id_docente,nombre')
                ->get();

            $result = $data->map(function ($item) {
                return [
                    'docente' => $item->docente->nombre,
                    'total_horas' => $item->total_horas,
                ];
            });

            return response()->json($result, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
