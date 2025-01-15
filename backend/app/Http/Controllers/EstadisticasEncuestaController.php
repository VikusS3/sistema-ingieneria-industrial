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
            ->whereIn('tipo_pregunta', ['seleccion_unica', 'seleccion_multiple'])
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
                    $porcentaje = ($opcionContada / $totalRespuestas) * 100;
                    $respuestasPorOpcion[$pregunta->pregunta][$opcion] = round($porcentaje, 2);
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

    // Resumen general de estadísticas para un formulario
    public function resumenEstadisticas($formularioId)
    {
        return response()->json([
            'total_respuestas' => $this->totalRespuestas($formularioId),
            'respuestas_por_tipo' => $this->respuestasPorTipo($formularioId),
            'respuestas_por_opcion' => $this->respuestasPorOpcion($formularioId),
            'respuestas_mas_comunes' => $this->respuestasMasComunes($formularioId),
        ]);
    }
}
