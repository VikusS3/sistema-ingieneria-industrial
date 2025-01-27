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

        // Obtener preguntas sobre el curso (orden del 13 al 17)
        $preguntasCurso = Pregunta::where('formulario_id', $formularioId)
            ->whereBetween('orden', [13, 17])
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
            ->whereIn('rd2.pregunta_id', $preguntasEvaluacion->pluck('id')->merge($preguntasCurso->pluck('id'))) // Preguntas evaluativas y de curso
            ->whereIn('rd1.pregunta_id', $preguntasDocentes->pluck('id')) // Preguntas de docentes
            ->select(
                'rd1.respuesta as docente', // Docente evaluado
                'rd2.respuesta as desempeno', // Calificación para cada pregunta evaluativa y de curso
                'rd2.pregunta_id'
            )
            ->get();

        // Agrupar las respuestas por docente y calcular estadísticas
        $estadisticas = $respuestas->groupBy('docente')->map(function ($respuestasDocente) use ($preguntasEvaluacion, $preguntasCurso) {
            // Inicializar las variables de totales por docente
            $totalMaximosEvaluacion = 45; // 9 preguntas * 5 máximo por pregunta
            $totalMaximosCurso = 20; // 4 preguntas * 5 máximo por pregunta
            $totalObtenidosEvaluacion = 0;
            $totalObtenidosCurso = 0;

            // Procesar las respuestas para cada pregunta evaluativa
            $preguntasEstadisticasEvaluacion = $preguntasEvaluacion->map(function ($pregunta) use ($respuestasDocente, &$totalObtenidosEvaluacion) {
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
                $totalObtenidosEvaluacion += $promedio;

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

            // Procesar las respuestas para cada pregunta de curso
            $preguntasEstadisticasCurso = $preguntasCurso->map(function ($pregunta) use ($respuestasDocente, &$totalObtenidosCurso) {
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
                $totalObtenidosCurso += $promedio;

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
            $porcentajeGeneralEvaluacion = $totalObtenidosEvaluacion ? round(($totalObtenidosEvaluacion * 100) / $totalMaximosEvaluacion, 2) : 0;
            $calificacionVigesimalGeneralEvaluacion = $totalObtenidosEvaluacion ? round(($totalObtenidosEvaluacion * 20) / $totalMaximosEvaluacion, 2) : 0;

            $porcentajeGeneralCurso = $totalObtenidosCurso ? round(($totalObtenidosCurso * 100) / $totalMaximosCurso, 2) : 0;
            $calificacionVigesimalGeneralCurso = $totalObtenidosCurso ? round(($totalObtenidosCurso * 20) / $totalMaximosCurso, 2) : 0;

            // Agregar los totales al resultado
            return [
                'estadisticas_evaluacion' => $preguntasEstadisticasEvaluacion,
                'resultado_final_evaluacion' => [
                    'total_maximos' => $totalMaximosEvaluacion,
                    'total_obtenidos' => round($totalObtenidosEvaluacion, 2),
                    'porcentaje_general' => $porcentajeGeneralEvaluacion . '%',
                    'calificacion_vigesimal_general' => $calificacionVigesimalGeneralEvaluacion,
                ],
                'estadisticas_curso' => $preguntasEstadisticasCurso,
                'resultado_final_curso' => [
                    'total_maximos' => $totalMaximosCurso,
                    'total_obtenidos' => round($totalObtenidosCurso, 2),
                    'porcentaje_general' => $porcentajeGeneralCurso . '%',
                    'calificacion_vigesimal_general' => $calificacionVigesimalGeneralCurso,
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
