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
            if ($this->esVisible($pregunta)) {
                $respuestasPorTipo[$pregunta->tipo_pregunta] = RespuestaDetalle::where('pregunta_id', $pregunta->id)->count();
            }
        }

        return response()->json(['respuestas_por_tipo' => $respuestasPorTipo]);
    }

    private function esVisible($pregunta)
    {
        // Verificar condiciones de visibilidad (ejemplo simplificado)
        if ($pregunta->condiciones_visibilidad) {
            foreach ($pregunta->condiciones_visibilidad as $condicion) {
                if (!$this->cumpleCondicion($condicion)) {
                    return false;
                }
            }
        }
        return true;
    }

    private function cumpleCondicion($condicion)
    {
        // Lógica para validar condiciones específicas
        return true; // Implementar según tus reglas de negocio
    }


    public function respuestasPorOpcion($formularioId)
    {
        $preguntas = Pregunta::where('formulario_id', $formularioId)
            ->whereIn('tipo_pregunta', ['seleccion_unica', 'escala'])
            ->get();
        $respuestasPorOpcion = [];

        foreach ($preguntas as $pregunta) {
            if ($this->esVisible($pregunta)) {
                $totalRespuestas = RespuestaDetalle::where('pregunta_id', $pregunta->id)->count();
                if ($totalRespuestas > 0) {
                    foreach ($pregunta->opciones as $opcion) {
                        $opcionContada = RespuestaDetalle::where('pregunta_id', $pregunta->id)
                            ->where('respuesta', $opcion)
                            ->count();
                        $respuestasPorOpcion[$pregunta->pregunta][$opcion] = $opcionContada;
                    }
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
            if ($this->esVisible($pregunta)) {
                $respuestas = RespuestaDetalle::where('pregunta_id', $pregunta->id)
                    ->groupBy('respuesta')
                    ->select('respuesta', DB::raw('count(*) as total'))
                    ->orderByDesc('total')
                    ->get();
                $respuestasMasComunes[$pregunta->pregunta] = $respuestas;
            }
        }

        return response()->json(['respuestas_mas_comunes' => $respuestasMasComunes]);
    }

    public function estadisticasDocentes($formularioId)
    {
        // Obtener preguntas evaluativas (orden del 4 al 12)
        $preguntasEvaluacion = Pregunta::where('formulario_id', $formularioId)
            ->whereBetween('orden', [4, 12])
            ->get(['id', 'pregunta', 'tipo_pregunta', 'orden']);

        // Obtener preguntas relacionadas con docentes (orden 3)
        $preguntasDocentes = Pregunta::where('formulario_id', $formularioId)
            ->where('orden', 3)
            ->get(['id', 'pregunta', 'condiciones_visibilidad']);

        // Obtener las respuestas asociadas al formulario
        $respuestas = DB::table('respuestas_detalle as rd1')
            ->join('respuestas_detalle as rd2', 'rd1.respuesta_id', '=', 'rd2.respuesta_id')
            ->join('respuestas', 'respuestas.id', '=', 'rd1.respuesta_id')
            ->where('respuestas.formulario_id', $formularioId)
            ->whereIn('rd2.pregunta_id', $preguntasEvaluacion->pluck('id')) // Preguntas evaluativas
            ->whereIn('rd1.pregunta_id', $preguntasDocentes->pluck('id')) // Preguntas de docentes
            ->select(
                'rd1.respuesta as docente', // Docente evaluado
                'rd2.respuesta as desempeno', // Calificación para cada pregunta evaluativa
                'rd2.pregunta_id'
            )
            ->get();

        // Agrupar las respuestas por docente y calcular estadísticas
        $estadisticas = $respuestas->groupBy('docente')->map(function ($respuestasDocente) use ($preguntasEvaluacion) {
            // Inicializar las variables de totales por docente
            $totalMaximos = 45; // 9 preguntas * 5 máximo por pregunta
            $totalObtenidos = 0;
            $totalPromedio = 0;
            $totalPorcentaje = 0;
            $totalCalificacionVigesimal = 0;

            // Procesar las respuestas para cada pregunta
            $preguntasEstadisticas = $preguntasEvaluacion->map(function ($pregunta) use ($respuestasDocente, &$totalObtenidos, &$totalPromedio, &$totalPorcentaje, &$totalCalificacionVigesimal) {
                // Filtrar respuestas para la pregunta actual
                $respuestasPregunta = $respuestasDocente->where('pregunta_id', $pregunta->id);

                // Calcular estadísticas para la pregunta
                $total = $respuestasPregunta->count();
                $promedio = $total > 0 ? $respuestasPregunta->avg('desempeno') : 0;
                $promedio = floatval($promedio);

                // Cálculos adicionales
                $maximo = 5; // Puntaje máximo
                $porcentaje = $promedio ? round(($promedio * 100) / $maximo, 2) : 0;
                $calificacionVigesimal = $promedio ? round(($promedio * 20) / $maximo, 2) : 0;

                // Acumular los totales para el docente
                $totalObtenidos += $promedio;
                $totalPromedio += $promedio;
                $totalPorcentaje += $porcentaje;
                $totalCalificacionVigesimal += $calificacionVigesimal;

                // Guardar el resultado para la pregunta actual
                return [
                    'pregunta' => $pregunta->pregunta,
                    'total_respuestas' => $total,
                    'maximo' => $maximo,
                    'obtenido' => round($promedio, 2),
                    'porcentaje' => round($porcentaje, 2) . '%',
                    'calificacion_vigesimal' => round($calificacionVigesimal, 2),
                ];
            });

            // Calcular los totales generales por docente
            $porcentajeGeneral = $totalObtenidos ? round(($totalObtenidos * 100) / $totalMaximos, 2) : 0;
            $calificacionVigesimalGeneral = $totalObtenidos ? round(($totalObtenidos * 20) / $totalMaximos, 2) : 0;

            // Agregar los totales al resultado
            return [
                'estadisticas' => $preguntasEstadisticas,
                'resultado_final' => [
                    'total_maximos' => $totalMaximos,
                    'total_obtenidos' => round($totalObtenidos, 2),
                    'porcentaje_general' => $porcentajeGeneral . '%',
                    'calificacion_vigesimal_general' => $calificacionVigesimalGeneral,
                ]
            ];
        });

        // Devolver la respuesta con las estadísticas y los totales por docente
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
