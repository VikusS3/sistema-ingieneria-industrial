<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\MesaDeAyuda;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class MesaDeAyudaController extends Controller
{
    public function index()
    {
        try {
            $mesaDeAyuda = MesaDeAyuda::orderBy('estado', 'asc')->orderBy('created_at', 'desc')->get();
            if ($mesaDeAyuda->isEmpty()) {
                return response()->json(['message' => 'No se encontraron solicitudes'], 404);
            }
            return response()->json($mesaDeAyuda);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las solicitudes', 'details' => $e->getMessage()], 500);
        }
    }


    private function hasRecentRequest($email)
    {
        $fiveMinutesAgo = now()->subMinutes(5);
        return MesaDeAyuda::where('correo', $email)
            ->where('created_at', '>=', $fiveMinutesAgo)
            ->exists();
    }

    public function createSolicitud(Request $request)
    {
        try {
            $validateData = Validator::make($request->all(), [
                'nombres_apellidos' => 'required|max:255|string',
                'correo' => 'required|email|max:255',
                'numero_celular' => 'required|max:9',
                'tipo_usuario' => 'required|in:docente,alumno',
                'tema' => 'required|max:150',
                'descripcion' => 'required|string',
                'prioridad' => 'required|in:alta,media,baja'
            ]);

            if ($validateData->fails()) {
                return response()->json($validateData->errors(), 422);
            }

            if ($this->hasRecentRequest($request->correo)) {
                return response()->json(['error' => 'Debe esperar 5 minutos antes de enviar otra solicitud'], 429);
            }

            $mesaDeAyuda = MesaDeAyuda::create($validateData->validate());
            return response()->json($mesaDeAyuda, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear la solicitud', 'details' => $e->getMessage()], 500);
        }
    }


    public function show(string $id)
    {
        try {
            $mesaDeAyuda = MesaDeAyuda::find($id);
            if (!$mesaDeAyuda) {
                return response()->json('Solicitud no encontrada', 404);
            }
            return response()->json($mesaDeAyuda);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener la solicitud', 'details' => $e->getMessage()], 500);
        }
    }

    public function update(Request $request, string $id)
    {
        try {
            $mesaDeAyuda = MesaDeAyuda::find($id);
            if (!$mesaDeAyuda) {
                return response()->json('Solicitud no encontrada', 404);
            }

            $validateData = Validator::make($request->all(), [
                'fecha_hora_atencion' => 'nullable|date_format:Y-m-d H:i:s',
                // Fecha y hora de atención
                'atendido_por' => 'nullable|string|max:255', // Nombre de quien atendió
                'tema' => 'sometimes|string|max:255', // Tema de la solicitud
                'descripcion' => 'sometimes|string', // Descripción de la solicitud
                'prioridad' => 'sometimes|in:alta,media,baja', // Nivel de prioridad
                'informacion_de_tecnico' => 'nullable|string', // Información del técnico
                'calificacion' => 'nullable|string', // Calificación de la atención
                'estado' => 'nullable|in:abierto,cerrado', // Estado de la solicitud
            ]);

            if ($validateData->fails()) {
                return response()->json($validateData->errors(), 422);
            }

            $mesaDeAyuda->update($validateData->validate());
            return response()->json($mesaDeAyuda);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar la solicitud', 'details' => $e->getMessage()], 500);
        }
    }

    public function destroy(string $id)
    {
        try {
            $mesaDeAyuda = MesaDeAyuda::find($id);
            if (!$mesaDeAyuda) {
                return response()->json('Solicitud no encontrada', 404);
            }
            $mesaDeAyuda->delete();
            return response()->json('Solicitud eliminada', 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al eliminar la solicitud', 'details' => $e->getMessage()], 500);
        }
    }

    /* Estadisticas */

    public function getSolicitudesPorEstado()
    {
        try {
            $solicitudesPorEstado = MesaDeAyuda::select('estado', DB::raw('count(*) as total'))
                ->groupBy('estado')
                ->get();
            return response()->json($solicitudesPorEstado);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las estadísticas', 'details' => $e->getMessage()], 500);
        }
    }


    public function getSolicitudesPorPrioridad()
    {
        try {
            $solicitudesPorPrioridad = MesaDeAyuda::select('prioridad', DB::raw('count(*) as total'))
                ->groupBy('prioridad')
                ->get();
            return response()->json($solicitudesPorPrioridad);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las estadísticas', 'details' => $e->getMessage()], 500);
        }
    }

    public function getSolictudesPorTecnico()
    {
        try {
            $solicitudesPorTecnico = MesaDeAyuda::select('atendido_por', DB::raw('count(*) as total'))
                ->where('estado', 'cerrado')
                ->groupBy('atendido_por')
                ->get();
            return response()->json($solicitudesPorTecnico);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las estadísticas', 'details' => $e->getMessage()], 500);
        }
    }

    public function getSolicitudesPorMes()
    {
        try {
            $currentYear = date('Y');
            $solicitudesPorMes = MesaDeAyuda::select(DB::raw('MONTH(created_at) as mes_numero'), DB::raw('MONTHNAME(created_at) as mes'), DB::raw('count(*) as total'))
                ->whereYear('created_at', $currentYear)
                ->groupBy(DB::raw('MONTH(created_at)'), DB::raw('MONTHNAME(created_at)'))
                ->orderBy(DB::raw('MONTH(created_at)'))
                ->get();

            // Traducir los nombres de los meses al español
            $mesesEnEspanol = [
                'January' => 'Enero',
                'February' => 'Febrero',
                'March' => 'Marzo',
                'April' => 'Abril',
                'May' => 'Mayo',
                'June' => 'Junio',
                'July' => 'Julio',
                'August' => 'Agosto',
                'September' => 'Septiembre',
                'October' => 'Octubre',
                'November' => 'Noviembre',
                'December' => 'Diciembre'
            ];

            foreach ($solicitudesPorMes as $solicitud) {
                $solicitud->mes = $mesesEnEspanol[$solicitud->mes];
            }

            return response()->json($solicitudesPorMes);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las estadísticas', 'details' => $e->getMessage()], 500);
        }
    }
}
