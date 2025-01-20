<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Formulario;
use App\Models\Pregunta;
use App\Models\Respuesta;
use App\Models\RespuestaDetalle;
use Illuminate\Support\Facades\DB;

class EstadisticasEncuestaController extends Controller
{
    public function totalRespuestas($formularioId)
    {
        $totalRespuestas = Respuesta::where('formulario_id', $formularioId)->count();
        return response()->json(['total_respuestas' => $totalRespuestas]);
    }

    // Respuestas por tipo de pregunta
    public function respuestasPorTipo($formularioId)
    {
        $preguntas = Pregunta::where('formulario_id', $formularioId)->get();
        $respuestasPorTipo = [];

        foreach ($preguntas as $pregunta) {
            $respuestasPorTipo[$pregunta->tipo_pregunta] = RespuestaDetalle::where('pregunta_id', $pregunta->id)->count();
        }

        return response()->json(['respuestas_por_tipo' => $respuestasPorTipo]);
    }

    // Porcentaje de respuestas por opción para preguntas de selección (única o múltiple)
    public function respuestasPorOpcion($formularioId)
    {
        $preguntas = Pregunta::where('formulario_id', $formularioId)
            ->whereIn('tipo_pregunta', ['seleccion_unica', 'seleccion_multiple', 'escala'])
            ->get();
        $respuestasPorOpcion = [];

        foreach ($preguntas as $pregunta) {
            $totalRespuestas = RespuestaDetalle::where('pregunta_id', $pregunta->id)->count();
            if ($totalRespuestas > 0) {
                $opciones = $pregunta->opciones; // Ya es un array, no necesitas json_decode()

                foreach ($opciones as $opcion) {
                    $opcionContada = RespuestaDetalle::where('pregunta_id', $pregunta->id)
                        ->where('respuesta', $opcion)
                        ->count();
                    $respuestasPorOpcion[$pregunta->pregunta][$opcion] = $opcionContada;
                }
            }
        }

        return response()->json(['respuestas_por_opcion' => $respuestasPorOpcion]);
    }


    // Respuestas más comunes para cada pregunta
    public function respuestasMasComunes($formularioId)
    {
        $respuestasMasComunes = [];

        $preguntas = Pregunta::where('formulario_id', $formularioId)->get();
        foreach ($preguntas as $pregunta) {
            if ($pregunta->tipo_pregunta != 'seleccion_unica' && $pregunta->tipo_pregunta != 'seleccion_multiple') {
                // Para preguntas no de selección, simplemente mostramos las respuestas
                $respuestasMasComunes[$pregunta->id] = RespuestaDetalle::where('pregunta_id', $pregunta->id)
                    ->groupBy('respuesta')
                    ->select('respuesta', DB::raw('count(*) as total'))
                    ->orderByDesc('total')
                    ->get();
            } else {
                // Para preguntas de selección (única o múltiple), contamos las opciones seleccionadas
                $opcionesContadas = RespuestaDetalle::where('pregunta_id', $pregunta->id)
                    ->groupBy('respuesta')
                    ->select('respuesta', DB::raw('count(*) as total'))
                    ->orderByDesc('total')
                    ->get();
                $respuestasMasComunes[$pregunta->pregunta] = $opcionesContadas;
            }
        }

        return response()->json(['respuestas_mas_comunes' => $respuestasMasComunes]);
    }

    public function estadisticasDocentes($formularioId)
    {
        // IDs de las preguntas relevantes
        $preguntaDocenteId = 5; // ID de la pregunta "Seleccione al docente"
        $preguntasRelevantes = [4, 6, 7, 8]; // IDs de las preguntas evaluativas

        // Obtener las preguntas relevantes
        $preguntasEvaluacion = Pregunta::whereIn('id', $preguntasRelevantes)
            ->where('formulario_id', $formularioId)
            ->get(['id', 'pregunta', 'tipo_pregunta']);

        // Obtener las respuestas para todas las preguntas evaluativas
        $respuestas = DB::table('respuestas_detalle as rd1')
            ->join('respuestas_detalle as rd2', 'rd1.respuesta_id', '=', 'rd2.respuesta_id')
            ->join('respuestas', 'respuestas.id', '=', 'rd1.respuesta_id')
            ->where('respuestas.formulario_id', $formularioId)
            ->whereIn('rd2.pregunta_id', $preguntasEvaluacion->pluck('id')) // Incluir solo las preguntas relevantes
            ->where('rd1.pregunta_id', $preguntaDocenteId) // Respuestas de "Seleccione al docente"
            ->select(
                'rd1.respuesta as docente', // Docente evaluado
                'rd2.respuesta as desempeno', // Calificación para cada pregunta evaluativa
                'rd2.pregunta_id'
            )
            ->get();

        // Agrupar respuestas por docente y por cada pregunta
        $estadisticas = $respuestas->groupBy('docente')->map(function ($respuestasDocente) use ($preguntasEvaluacion) {
            $resultadosDocente = [];

            foreach ($preguntasEvaluacion as $pregunta) {
                // Filtrar respuestas para la pregunta actual
                $respuestasPregunta = $respuestasDocente->where('pregunta_id', $pregunta->id);

                // Calcular estadísticas para la pregunta
                $total = $respuestasPregunta->count();

                // Verificar si hay respuestas antes de calcular el promedio
                $promedio = $total > 0 ? $respuestasPregunta->avg('desempeno') : 0;

                // Asegurarse de que el promedio sea numérico
                $promedio = floatval($promedio);

                // Cálculos adicionales
                $maximo = 5; // Puntaje máximo
                $porcentaje = $promedio ? round(($promedio * 100) / $maximo, 2) : 0;
                $calificacionVigesimal = $promedio ? round(($promedio * 20) / $maximo, 2) : 0;

                // Guardar el resultado para la pregunta actual
                $resultadosDocente[] = [
                    'pregunta' => $pregunta->pregunta,
                    'total_respuestas' => $total,
                    'maximo' => $maximo,
                    'obtenido' => round($promedio, 2),
                    'porcentaje' => round($porcentaje, 2) . '%',
                    'calificacion_vigesimal' => round($calificacionVigesimal, 2),
                ];
            }

            return $resultadosDocente;
        });

        return response()->json($estadisticas);
    }


    // Resumen general de estadísticas para un formulario
    public function resumenEstadisticas($formularioId)
    {
        return response()->json([
            'total_respuestas' => $this->totalRespuestas($formularioId),
            'respuestas_por_tipo' => $this->respuestasPorTipo($formularioId),
            'respuestas_por_opcion' => $this->respuestasPorOpcion($formularioId),
            'respuestas_mas_comunes' => $this->respuestasMasComunes($formularioId),
            'estadisticas_docentes' => $this->estadisticasDocentes($formularioId),
        ]);
    }
}
