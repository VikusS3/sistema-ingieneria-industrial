<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Imports\EncuestaImport;
use App\Models\Encuesta;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\DB;

class EncuestaController extends Controller
{
    public function importar(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:xlsx,xls',
            'formulario_id' => 'required|exists:formularios,id'
        ]);

        try {
            $formularioId = $request->input('formulario_id');

            // Puedes eliminar solo las encuestas de ese formulario si deseas reemplazar
            Encuesta::where('formulario_id', $formularioId)->delete();

            // Importar con formulario_id
            Excel::import(new EncuestaImport($request->formulario_id), $request->file('file'));


            return response()->json(['message' => 'Archivo importado correctamente']);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error en la importación', 'detalle' => $e->getMessage()], 500);
        }
    }


    public function listarPorFormulario(Request $request)
    {
        $request->validate([
            'formulario_id' => 'required|exists:formularios,id'
        ]);

        $formularioId = $request->input('formulario_id');

        $encuestas = Encuesta::where('formulario_id', $formularioId)->get();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas en este formulario.']);
        }

        return response()->json($encuestas);
    }

    public function index()
    {
        $encuestas = Encuesta::all();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas.']);
        }

        return response()->json($encuestas);
    }

    public function obtenerCursosDocentes()
    {
        $cursosDocentes = Encuesta::select('curso_docente')
            ->distinct()
            ->whereNotNull('curso_docente')
            ->where('curso_docente', '!=', '')
            ->pluck('curso_docente')
            ->unique()
            ->sort()
            ->values();

        return response()->json($cursosDocentes);
    }


    public function obtenerEvaluacionDocenteDesdeExcel($formularioId)
    {
        $camposEvaluacion = ['motivacion', 'claridad', 'metodos', 'actitud']; // 4 preguntas
        $camposCurso = ['objetivos', 'material', 'expectativas', 'novedad'];   // 4 preguntas

        // Obtener encuestas del formulario
        $encuestas = Encuesta::where('formulario_id', $formularioId)->get();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas registradas para este formulario.'], 404);
        }

        // Agrupar por docente
        $estadisticas = $encuestas->groupBy('curso_docente')->map(function ($grupo, $docente) use ($camposEvaluacion, $camposCurso) {
            $calcular = function ($campos) use ($grupo) {
                $total = 0;
                $resultados = [];

                foreach ($campos as $campo) {
                    $valores = $grupo->pluck($campo)->filter(fn($v) => is_numeric($v));
                    $promedio = $valores->avg() ?? 0;
                    $total += $promedio;

                    $resultados[] = [
                        'pregunta' => ucfirst($campo),
                        'total_respuestas' => $valores->count(),
                        'maximo' => 5,
                        'obtenido' => round($promedio, 2),
                        'porcentaje' => round(($promedio * 100) / 5, 2) . '%',
                        'calificacion_vigesimal' => round(($promedio * 20) / 5, 2),
                    ];
                }

                return [$resultados, $total];
            };

            [$evaluacionStats, $sumaEvaluacion] = $calcular($camposEvaluacion);
            [$cursoStats, $sumaCurso] = $calcular($camposCurso);

            $totalMaximosEvaluacion = count($camposEvaluacion) * 5;
            $totalMaximosCurso = count($camposCurso) * 5;

            $porcentajeEval = round(($sumaEvaluacion * 100) / $totalMaximosEvaluacion, 2);
            $vigesimalEval = round(($sumaEvaluacion * 20) / $totalMaximosEvaluacion, 2);
            $porcentajeCurso = round(($sumaCurso * 100) / $totalMaximosCurso, 2);
            $vigesimalCurso = round(($sumaCurso * 20) / $totalMaximosCurso, 2);

            return [
                'docente' => $docente,
                'total_respuestas' => $grupo->count(),
                'estadisticas_evaluacion' => $evaluacionStats,
                'resultado_final_evaluacion' => [
                    'total_maximos' => $totalMaximosEvaluacion,
                    'total_obtenidos' => round($sumaEvaluacion, 2),
                    'porcentaje_general' => $porcentajeEval . '%',
                    'calificacion_vigesimal_general' => $vigesimalEval,
                ],
                'estadisticas_curso' => $cursoStats,
                'resultado_final_curso' => [
                    'total_maximos' => $totalMaximosCurso,
                    'total_obtenidos' => round($sumaCurso, 2),
                    'porcentaje_general' => $porcentajeCurso . '%',
                    'calificacion_vigesimal_general' => $vigesimalCurso,
                ],
                'resultado_final' => [
                    'total_maximos' => $totalMaximosEvaluacion + $totalMaximosCurso,
                    'total_obtenidos' => round($sumaEvaluacion + $sumaCurso, 2),
                    'porcentaje_general' => round(($porcentajeEval + $porcentajeCurso) / 2, 2) . '%',
                    'calificacion_vigesimal_general' => round(($vigesimalEval + $vigesimalCurso) / 2, 2),
                ],
                'sugerencias' => $grupo->pluck('sugerencia')->filter()->unique()->values(),
                'maestrias' => $grupo->pluck('programa')->filter()->unique()->values(),
            ];
        });

        $data = [
            'title' => 'Reporte de Evaluación Docente',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'estadisticas' => $estadisticas,
        ];

        $pdf = Pdf::loadView('reportes.evaluacionDocenteExcel', $data);
        return $pdf->download("reporte-evaluacion-docente-{$formularioId}.pdf");
    }

    public function obtenerEvaluacionDocenteDesdeExcelIndividual($formularioId, $docente)
    {
        $camposEvaluacion = ['motivacion', 'claridad', 'metodos', 'actitud']; // 4 preguntas
        $camposCurso = ['objetivos', 'material', 'expectativas', 'novedad'];   // 4 preguntas

        // Obtener encuestas del formulario
        $encuestas = Encuesta::where('formulario_id', $formularioId)->get();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas registradas para este formulario.'], 404);
        }

        // Filtrar por docente
        $encuestas = $encuestas->where('curso_docente', $docente);

        // Agrupar por docente
        $estadisticas = $encuestas->groupBy('curso_docente')->map(function ($grupo, $docente) use ($camposEvaluacion, $camposCurso) {
            $calcular = function ($campos) use ($grupo) {
                $total = 0;
                $resultados = [];

                foreach ($campos as $campo) {
                    $valores = $grupo->pluck($campo)->filter(fn($v) => is_numeric($v));
                    $promedio = $valores->avg() ?? 0;
                    $total += $promedio;

                    $resultados[] = [
                        'pregunta' => ucfirst($campo),
                        'total_respuestas' => $valores->count(),
                        'maximo' => 5,
                        'obtenido' => round($promedio, 2),
                        'porcentaje' => round(($promedio * 100) / 5, 2) . '%',
                        'calificacion_vigesimal' => round(($promedio * 20) / 5, 2),
                    ];
                }

                return [$resultados, $total];
            };

            [$evaluacionStats, $sumaEvaluacion] = $calcular($camposEvaluacion);
            [$cursoStats, $sumaCurso] = $calcular($camposCurso);

            $totalMaximosEvaluacion = count($camposEvaluacion) * 5;
            $totalMaximosCurso = count($camposCurso) * 5;

            $porcentajeEval = round(($sumaEvaluacion * 100) / $totalMaximosEvaluacion, 2);
            $vigesimalEval = round(($sumaEvaluacion * 20) / $totalMaximosEvaluacion, 2);
            $porcentajeCurso = round(($sumaCurso * 100) / $totalMaximosCurso, 2);
            $vigesimalCurso = round(($sumaCurso * 20) / $totalMaximosCurso, 2);

            return [
                'docente' => $docente,
                'total_respuestas' => $grupo->count(),
                'estadisticas_evaluacion' => $evaluacionStats,
                'resultado_final_evaluacion' => [
                    'total_maximos' => $totalMaximosEvaluacion,
                    'total_obtenidos' => round($sumaEvaluacion, 2),
                    'porcentaje_general' => $porcentajeEval . '%',
                    'calificacion_vigesimal_general' => $vigesimalEval,
                ],
                'estadisticas_curso' => $cursoStats,
                'resultado_final_curso' => [
                    'total_maximos' => $totalMaximosCurso,
                    'total_obtenidos' => round($sumaCurso, 2),
                    'porcentaje_general' => $porcentajeCurso . '%',
                    'calificacion_vigesimal_general' => $vigesimalCurso,
                ],
                'resultado_final' => [
                    'total_maximos' => $totalMaximosEvaluacion + $totalMaximosCurso,
                    'total_obtenidos' => round($sumaEvaluacion + $sumaCurso, 2),
                    'porcentaje_general' => round(($porcentajeEval + $porcentajeCurso) / 2, 2) . '%',
                    'calificacion_vigesimal_general' => round(($vigesimalEval + $vigesimalCurso) / 2, 2),
                ],
                'sugerencias' => $grupo->pluck('sugerencia')->filter()->unique()->values(),
                'maestrias' => $grupo->pluck('programa')->filter()->unique()->values(),
            ];
        });

        $data = [
            'title' => 'Reporte de Evaluación Docente',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'estadisticas' => $estadisticas,
        ];

        $pdf = Pdf::loadView('reportes.evaluacionDocenteExcelIndividual', $data);
        return $pdf->download("reporte-evaluacion-docente-individual-{$formularioId}.pdf");
    }

    public function obtenerEvaluacionMesaDesdeExcel($formularioId)
    {
        // Campos de evaluación para Mesa de Partes
        $camposMesaDePartes = ['soporte', 'comunicacion', 'tramites', 'respuesta'];

        // Obtener encuestas del formulario
        $encuestas = Encuesta::where('formulario_id', $formularioId)->get();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas registradas para este formulario.'], 404);
        }

        $totalObtenidos = 0;

        $estadisticas = collect($camposMesaDePartes)->map(function ($campo) use ($encuestas, &$totalObtenidos) {
            $valores = $encuestas->pluck($campo)->filter(fn($v) => is_numeric($v));
            $promedio = $valores->avg() ?? 0;
            $maximo = 5;

            $totalObtenidos += $promedio;

            return [
                'pregunta' => ucfirst($campo),
                'total_respuestas' => $valores->count(),
                'maximo' => $maximo,
                'obtenido' => round($promedio, 2),
                'porcentaje' => round(($promedio * 100) / $maximo, 2) . '%',
                'calificacion_vigesimal' => round(($promedio * 20) / $maximo, 2),
            ];
        });

        $totalMaximos = count($camposMesaDePartes) * 5;
        $porcentajeGeneral = round(($totalObtenidos * 100) / $totalMaximos, 2);
        $calificacionVigesimalGeneral = round(($totalObtenidos * 20) / $totalMaximos, 2);

        // Preparar datos para el reporte
        $data = [
            'title' => 'Reporte de Evaluación Mesa de Partes',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'estadisticas' => [
                'estadisticas_evaluacion' => $estadisticas,
                'resultado_final_evaluacion' => [
                    'total_maximos' => $totalMaximos,
                    'total_obtenidos' => round($totalObtenidos, 2),
                    'porcentaje_general' => $porcentajeGeneral . '%',
                    'calificacion_vigesimal_general' => $calificacionVigesimalGeneral,
                ],
            ],
        ];

        // Generar el PDF
        $pdf = Pdf::loadView('reportes.evaluacionMesaDePartes', $data);
        return $pdf->download("reporte-evaluacion-mesa-de-partes-{$formularioId}.pdf");
    }
}
