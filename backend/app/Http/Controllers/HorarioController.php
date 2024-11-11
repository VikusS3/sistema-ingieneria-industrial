<?php

namespace App\Http\Controllers;

use App\Events\HorarioActualizado;
use App\Models\Horario;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HorarioController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Horario::with(['aula', 'docente', 'semestre', 'curso'])->orderBy('hora_inicio', 'asc');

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

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validateData = Validator::make($request->all(), [
            'dia' => 'required|string|in:Lunes,Martes,Miercoles,Jueves,Viernes,Sabado,Domingo',
            'hora_inicio' => 'required|date_format:H:i:s|before:hora_fin',
            'hora_fin' => 'required|date_format:H:i:s|after:hora_inicio',
            'id_aula' => 'required|integer',
            'id_curso' => 'required|integer',
            'id_docente' => 'required|integer',
            'id_semestre' => 'required|integer',
            'estado' => 'required|string|in:pendiente,en_curso,finalizado',
            'modalidad' => 'required|string|in:presencial,virtual',
        ]);

        // Si la validación falla mostrar errores personalizados
        if ($validateData->fails()) {
            $errors = $validateData->errors();
            $messages = [];

            if ($errors->has('dia')) {
                $messages[] = 'El día es obligatorio y debe ser Lunes, Martes, Miércoles, Jueves, Viernes, Sábado o Domingo.';
            }
            if ($errors->has('hora_inicio')) {
                $messages[] = 'La hora de inicio es obligatoria y debe tener el formato HH:MM:SS y ser menor a la hora de fin.';
            }
            if ($errors->has('hora_fin')) {
                $messages[] = 'La hora de fin es obligatoria y debe tener el formato HH:MM:SS y ser mayor a la hora de inicio.';
            }
            if ($errors->has('id_aula')) {
                $messages[] = 'El id del aula es obligatorio y debe ser un número entero.';
            }
            if ($errors->has('id_curso')) {
                $messages[] = 'El id del curso es obligatorio y debe ser un número entero.';
            }
            if ($errors->has('id_docente')) {
                $messages[] = 'El id del docente es obligatorio y debe ser un número entero.';
            }
            if ($errors->has('id_semestre')) {
                $messages[] = 'El id del semestre es obligatorio y debe ser un número entero.';
            }
            if ($errors->has('estado')) {
                $messages[] = 'El estado es obligatorio y debe ser pendiente, en curso o finalizado.';
            }
            if ($errors->has('modalidad')) {
                $messages[] = 'La modalidad es obligatoria y debe ser presencial o virtual.';
            }

            return response()->json(['errors' => $messages], 400);
        }


        try {
            $horario = Horario::create($validateData->validate());

            return response()->json($horario, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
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
            'id_aula' => 'sometimes|required|integer',
            'id_curso' => 'sometimes|required|integer',
            'id_docente' => 'sometimes|required|integer',
            'id_semestre' => 'sometimes|required|integer',
            'estado' => 'sometimes|required|string|in:pendiente,en_curso,finalizado',
            'modalidad' => 'sometimes|required|string|in:presencial,virtual',
        ]);

        // Si la validación falla mostrar errores personalizados
        if ($validateData->fails()) {
            $errors = $validateData->errors();
            $messages = [];

            if ($errors->has('dia')) {
                $messages[] = 'El día es obligatorio y debe ser Lunes, Martes, Miércoles, Jueves, Viernes, Sábado o Domingo.';
            }
            if ($errors->has('hora_inicio')) {
                $messages[] = 'La hora de inicio es obligatoria y debe tener el formato HH:MM:SS.';
            }
            if ($errors->has('hora_fin')) {
                $messages[] = 'La hora de fin es obligatoria y debe tener el formato HH:MM:SS.';
            }
            if ($errors->has('id_aula')) {
                $messages[] = 'El id del aula es obligatorio y debe ser un número entero.';
            }
            if ($errors->has('id_curso')) {
                $messages[] = 'El id del curso es obligatorio y debe ser un número entero.';
            }
            if ($errors->has('id_docente')) {
                $messages[] = 'El id del docente es obligatorio y debe ser un número entero.';
            }
            if ($errors->has('id_semestre')) {
                $messages[] = 'El id del semestre es obligatorio y debe ser un número entero.';
            }
            if ($errors->has('estado')) {
                $messages[] = 'El estado es obligatorio y debe ser pendiente, en curso o finalizado.';
            }
            if ($errors->has('modalidad')) {
                $messages[] = 'La modalidad es obligatoria y debe ser presencial o virtual.';
            }

            return response()->json(['errors' => $messages], 400);
        }

        try {
            $horario->update($validateData->validate());

            return response()->json($horario, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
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
                ->paginate(8);

            if ($horarios->isEmpty()) {
                return response()->json(['message' => 'No se encontraron horarios.'], 404);
            }

            return response()->json($horarios, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    // public function streamHorarios(Request $request)
    // {
    //     $response = response()->stream(function () {
    //         while (true) {
    //             // Obtén el horario actualizado, puedes adaptar esto a tus necesidades
    //             $horarios = Horario::with(['aula', 'docente', 'semestre', 'curso'])
    //                 ->where('dia', now()->locale('es')->dayName)
    //                 ->orderBy('hora_inicio', 'asc')
    //                 ->get();

    //             // Envía los datos a través del stream
    //             echo "data: " . json_encode($horarios) . "\n\n";

    //             // Limita la frecuencia de las actualizaciones
    //             sleep(10); // Actualiza cada 10 segundos
    //         }
    //     });

    //     $response->headers->set('Content-Type', 'text/event-stream');
    //     $response->headers->set('Cache-Control', 'no-cache');
    //     $response->headers->set('Connection', 'keep-alive');
    //     return $response;
    // }
}
