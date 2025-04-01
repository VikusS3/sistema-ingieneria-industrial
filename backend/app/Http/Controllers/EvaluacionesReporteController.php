<?php

namespace App\Http\Controllers;

use App\Models\Pregunta;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf as PDF;
use Illuminate\Support\Facades\DB;

class EvaluacionesReporteController extends Controller
{
    /*Reporte para la evaluacion docente  PDF*/
    public function obtenerEvaluacionDocentePdf($formularioId)
    {
        // Obtener preguntas evaluativas y de curso
        $preguntasEvaluacion = Pregunta::where('formulario_id', $formularioId)->whereBetween('orden', [4, 12])->get(['id', 'pregunta', 'tipo_pregunta', 'orden']);
        $preguntasCurso = Pregunta::where('formulario_id', $formularioId)->whereBetween('orden', [13, 17])->get(['id', 'pregunta', 'tipo_pregunta', 'orden']);
        $preguntasDocentes = Pregunta::where('formulario_id', $formularioId)->where('orden', 3)->get(['id', 'pregunta', 'condiciones_visibilidad']);
        $preguntaSugerencia = Pregunta::where('formulario_id', $formularioId)->where('orden', 29)->first(['id', 'pregunta', 'condiciones_visibilidad']);
        $preguntaMaestria = Pregunta::where('formulario_id', $formularioId)->where('orden', 1)->first(['id', 'pregunta', 'condiciones_visibilidad']);

        // Obtener las respuestas asociadas al formulario
        $respuestas = DB::table('respuestas_detalle as rd1')
            ->join('respuestas_detalle as rd2', 'rd1.respuesta_id', '=', 'rd2.respuesta_id')
            ->join('respuestas', 'respuestas.id', '=', 'rd1.respuesta_id')
            ->where('respuestas.formulario_id', $formularioId)
            ->whereIn('rd2.pregunta_id', $preguntasEvaluacion->pluck('id')->merge($preguntasCurso->pluck('id')))
            ->whereIn('rd1.pregunta_id', $preguntasDocentes->pluck('id'))
            ->select('rd1.respuesta as docente', 'rd2.respuesta as desempeno', 'rd2.pregunta_id', 'rd1.respuesta_id')
            ->get();

        // Obtener las sugerencias asociadas a cada respuesta
        $respuestasSugerencias = DB::table('respuestas_detalle')
            ->where('pregunta_id', $preguntaSugerencia->id)
            ->select('respuesta_id', 'respuesta')
            ->get()
            ->groupBy('respuesta_id'); // Agrupar por respuesta_id para asociarlas a cada respuesta

        //Obtener las maestrias asociadas a cada respuesta
        $respuestasMaestrias = DB::table('respuestas_detalle')
            ->where('pregunta_id', $preguntaMaestria->id)
            ->select('respuesta_id', 'respuesta')
            ->get()
            ->groupBy('respuesta_id'); // Agrupar por respuesta_id para asociarlas a cada respuesta

        // Agrupar las respuestas por docente y calcular estadísticas
        $estadisticas = $respuestas->groupBy('docente')->map(function ($respuestasDocente) use ($preguntasEvaluacion, $preguntasCurso, $respuestasSugerencias, $respuestasMaestrias) {
            $totalMaximosEvaluacion = 45; // 9 preguntas * 5 máximo por pregunta
            $totalMaximosCurso = 25; // 5 preguntas * 5 máximo por pregunta
            $totalObtenidosEvaluacion = 0;
            $totalObtenidosCurso = 0;

            // Función para calcular estadísticas por pregunta
            $calcularEstadisticas = function ($preguntas, &$totalObtenidos) use ($respuestasDocente) {
                return $preguntas->map(function ($pregunta) use ($respuestasDocente, &$totalObtenidos) {
                    $respuestasPregunta = $respuestasDocente->where('pregunta_id', $pregunta->id);
                    $total = $respuestasPregunta->count();
                    $promedio = $total > 0 ? floatval($respuestasPregunta->avg('desempeno')) : 0;
                    $maximo = 5;
                    $porcentaje = $promedio ? round(($promedio * 100) / $maximo, 2) : 0;
                    $calificacionVigesimal = $promedio ? round(($promedio * 20) / $maximo, 2) : 0;
                    $totalObtenidos += $promedio;

                    return [
                        'pregunta' => $pregunta->pregunta,
                        'total_respuestas' => $total,
                        'maximo' => $maximo,
                        'obtenido' => round($promedio, 2),
                        'porcentaje' => $porcentaje . '%',
                        'calificacion_vigesimal' => $calificacionVigesimal,
                    ];
                });
            };

            $preguntasEstadisticasEvaluacion = $calcularEstadisticas($preguntasEvaluacion, $totalObtenidosEvaluacion);
            $preguntasEstadisticasCurso = $calcularEstadisticas($preguntasCurso, $totalObtenidosCurso);

            $porcentajeGeneralEvaluacion = $totalObtenidosEvaluacion ? round(($totalObtenidosEvaluacion * 100) / $totalMaximosEvaluacion, 2) : 0;
            $calificacionVigesimalGeneralEvaluacion = $totalObtenidosEvaluacion ? round(($totalObtenidosEvaluacion * 20) / $totalMaximosEvaluacion, 2) : 0;
            $porcentajeGeneralCurso = $totalObtenidosCurso ? round(($totalObtenidosCurso * 100) / $totalMaximosCurso, 2) : 0;
            $calificacionVigesimalGeneralCurso = $totalObtenidosCurso ? round(($totalObtenidosCurso * 20) / $totalMaximosCurso, 2) : 0;

            $porcentajeGeneral = ($porcentajeGeneralEvaluacion + $porcentajeGeneralCurso) / 2;
            $calificacionVigesimalGeneral = ($calificacionVigesimalGeneralEvaluacion + $calificacionVigesimalGeneralCurso) / 2;


            // Obtener sugerencias asociadas al docente
            $sugerenciasDocente = $respuestasDocente->pluck('respuesta_id')->map(function ($respuestaId) use ($respuestasSugerencias) {
                return $respuestasSugerencias->get($respuestaId, collect())->pluck('respuesta')->toArray();
            })->collapse()->unique()->values(); // Eliminar duplicados y mantener valores ordenados

            // Obtener maestrias asociadas al docente
            $maestriasDocente = $respuestasDocente->pluck('respuesta_id')->map(function ($respuestaId) use ($respuestasMaestrias) {
                return $respuestasMaestrias->get($respuestaId, collect())->pluck('respuesta')->toArray();
            })->collapse()->unique()->values(); // Eliminar duplicados y mantener valores ordenados

            return [
                'total_respuestas' => $respuestasDocente->groupBy('respuesta_id')->count(),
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
                ],
                'resultado_final' => [
                    'total_maximos' => $totalMaximosEvaluacion + $totalMaximosCurso,
                    'total_obtenidos' => round($totalObtenidosEvaluacion + $totalObtenidosCurso, 2),
                    'porcentaje_general' => round($porcentajeGeneral, 2) . '%',
                    'calificacion_vigesimal_general' => round($calificacionVigesimalGeneral, 2),
                ],
                'sugerencias' => $sugerenciasDocente,
                'maestrias' => $maestriasDocente,
            ];
        });

        // Datos para el reporte
        $data = [
            'title' => 'Reporte de Evaluación Docente',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'estadisticas' => $estadisticas,
        ];

        // Generar el PDF
        //return response()->json($data);
        $pdf = PDF::loadView('reportes.evaluacionDocente', $data);
        return $pdf->download('reporte-evaluacion-docente.pdf');
    }

    public function obtenerEvaluacionMesaPdf($formularioId)
    {
        // Obtener las preguntas dentro del rango
        $preguntasEvalucacionMesaDePartes = Pregunta::where('formulario_id', $formularioId)
            ->whereBetween('orden', [18, 28])
            ->get(['id', 'pregunta', 'tipo_pregunta', 'orden']);

        // Obtener las respuestas asociadas al formulario (sin agrupar por docente)
        $respuestas = DB::table('respuestas_detalle as rd1')
            ->join('respuestas_detalle as rd2', 'rd1.respuesta_id', '=', 'rd2.respuesta_id')
            ->join('respuestas', 'respuestas.id', '=', 'rd1.respuesta_id')
            ->where('respuestas.formulario_id', $formularioId)
            ->whereIn('rd2.pregunta_id', $preguntasEvalucacionMesaDePartes->pluck('id'))
            ->select('rd2.respuesta as desempeno', 'rd2.pregunta_id', 'rd1.respuesta_id')
            ->get();

        // Función para calcular las estadísticas generales de las respuestas
        $totalMaximosEvaluacion = 55; // 11 preguntas * 5 máximo por pregunta
        $totalObtenidosEvaluacion = 0;

        $calcularEstadisticas = function ($preguntas, &$totalObtenidos) use ($respuestas) {
            return $preguntas->map(function ($pregunta) use ($respuestas, &$totalObtenidos) {
                $respuestasPregunta = $respuestas->where('pregunta_id', $pregunta->id);
                $total = $respuestasPregunta->count();
                $promedio = $total > 0 ? floatval($respuestasPregunta->avg('desempeno')) : 0;
                $maximo = 5;
                $porcentaje = $promedio ? round(($promedio * 100) / $maximo, 2) : 0;
                $calificacionVigesimal = $promedio ? round(($promedio * 20) / $maximo, 2) : 0;
                $totalObtenidos += $promedio;

                return [
                    'pregunta' => $pregunta->pregunta,
                    'total_respuestas' => $total,
                    'maximo' => $maximo,
                    'obtenido' => round($promedio, 2),
                    'porcentaje' => $porcentaje . '%',
                    'calificacion_vigesimal' => $calificacionVigesimal,
                ];
            });
        };

        // Calcular estadísticas para las preguntas del rango
        $preguntasEstadisticasEvaluacion = $calcularEstadisticas($preguntasEvalucacionMesaDePartes, $totalObtenidosEvaluacion);

        // Calcular los resultados generales
        $porcentajeGeneralEvaluacion = $totalObtenidosEvaluacion ? round(($totalObtenidosEvaluacion * 100) / $totalMaximosEvaluacion, 2) : 0;
        $calificacionVigesimalGeneralEvaluacion = $totalObtenidosEvaluacion ? round(($totalObtenidosEvaluacion * 20) / $totalMaximosEvaluacion, 2) : 0;



        // Datos para el reporte
        $data = [
            'title' => 'Reporte de Evaluación Mesa de Partes',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'estadisticas' => [
                'estadisticas_evaluacion' => $preguntasEstadisticasEvaluacion,
                'resultado_final_evaluacion' => [
                    'total_maximos' => $totalMaximosEvaluacion,
                    'total_obtenidos' => round($totalObtenidosEvaluacion, 2),
                    'porcentaje_general' => $porcentajeGeneralEvaluacion . '%',
                    'calificacion_vigesimal_general' => $calificacionVigesimalGeneralEvaluacion,
                ],
            ],
        ];

        // Generar el PDF
        $pdf = PDF::loadView('reportes.evaluacionMesaDePartes', $data);
        return $pdf->download('reporte-evaluacion-mesa-de-partes.pdf');
    }
}
