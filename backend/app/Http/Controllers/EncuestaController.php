<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Imports\EncuestaImport;
use App\Models\AlumnosMat;
use App\Models\Encuesta;
use App\Models\Formulario;
use App\Data\EncuestaPreguntas;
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

    // public function obtenerEvaluacionDocenteDesdeExcel($formularioId)
    // {
    //     $camposEvaluacion = ['motivacion', 'claridad', 'metodos', 'actitud'];
    //     $camposCurso = ['objetivos', 'material', 'expectativas', 'novedad'];

    //     $formulario = Formulario::find($formularioId);
    //     if (!$formulario) {
    //         return response()->json(['message' => 'Formulario no encontrado.'], 404);
    //     }

    //     // Extraer semestre desde el nombre del formulario
    //     preg_match('/(\d{4})[-\s]?(I|II)/i', $formulario->nombre, $coincidencias);
    //     $semestreExtraido = $coincidencias ? "{$coincidencias[1]}-{$coincidencias[2]}" : 'N/A';

    //     $encuestas = Encuesta::where('formulario_id', $formularioId)->get();

    //     if ($encuestas->isEmpty()) {
    //         return response()->json(['message' => 'No hay encuestas registradas para este formulario.'], 404);
    //     }

    //     // Agrupar por docente y ciclo
    //     $estadisticas = $encuestas->groupBy(function ($item) {
    //         return $item->curso_docente . '|' . $item->ciclo;
    //     })->map(function ($grupo, $key) use ($camposEvaluacion, $camposCurso) {
    //         [$docenteKey, $cicloKey] = explode('|', $key);

    //         [$evaluacionStats, $sumaEvaluacion] = $this->calcularEstadisticas($grupo, $camposEvaluacion);
    //         [$cursoStats, $sumaCurso] = $this->calcularEstadisticas($grupo, $camposCurso);

    //         $totalMaximosEvaluacion = count($camposEvaluacion) * 5;
    //         $totalMaximosCurso = count($camposCurso) * 5;

    //         $porcentajeEval = round(($sumaEvaluacion * 100) / $totalMaximosEvaluacion, 2);
    //         $vigesimalEval = round(($sumaEvaluacion * 20) / $totalMaximosEvaluacion, 2);
    //         $porcentajeCurso = round(($sumaCurso * 100) / $totalMaximosCurso, 2);
    //         $vigesimalCurso = round(($sumaCurso * 20) / $totalMaximosCurso, 2);

    //         return [
    //             'docente' => $docenteKey,
    //             'ciclo' => $cicloKey,
    //             'total_respuestas' => $grupo->count(),
    //             'estadisticas_evaluacion' => $evaluacionStats,
    //             'resultado_final_evaluacion' => [
    //                 'total_maximos' => $totalMaximosEvaluacion,
    //                 'total_obtenidos' => round($sumaEvaluacion, 2),
    //                 'porcentaje_general' => $porcentajeEval . '%',
    //                 'calificacion_vigesimal_general' => $vigesimalEval,
    //             ],
    //             'estadisticas_curso' => $cursoStats,
    //             'resultado_final_curso' => [
    //                 'total_maximos' => $totalMaximosCurso,
    //                 'total_obtenidos' => round($sumaCurso, 2),
    //                 'porcentaje_general' => $porcentajeCurso . '%',
    //                 'calificacion_vigesimal_general' => $vigesimalCurso,
    //             ],
    //             'resultado_final' => [
    //                 'total_maximos' => $totalMaximosEvaluacion + $totalMaximosCurso,
    //                 'total_obtenidos' => round($sumaEvaluacion + $sumaCurso, 2),
    //                 'porcentaje_general' => round(($porcentajeEval + $porcentajeCurso) / 2, 2) . '%',
    //                 'calificacion_vigesimal_general' => round(($vigesimalEval + $vigesimalCurso) / 2, 2),
    //             ],
    //             'sugerencias' => $grupo->pluck('sugerencia')->filter()->unique()->values(),
    //             'maestrias' => $grupo->pluck('programa')->filter()->unique()->values(),
    //         ];
    //     });

    //     // Ordenar por ciclo
    //     $estadisticas = $estadisticas->sortBy('ciclo');

    //     $data = [
    //         'title' => 'Reporte de Evaluación Docente',
    //         'date' => now()->setTimezone('America/Lima')->format('d-m-Y'),
    //         'estadisticas' => $estadisticas,
    //         'semestre' => $semestreExtraido,
    //     ];

    //     $pdf = Pdf::loadView('reportes.evaluacionDocenteExcel', $data);
    //     return $pdf->download("reporte-evaluacion-docente-{$formularioId}.pdf");
    // }



    public function obtenerEvaluacionDocenteDesdeExcel($formularioId)
    {
        $camposEvaluacion = ['motivacion', 'claridad', 'metodos', 'actitud'];
        $camposCurso = ['objetivos', 'material', 'expectativas', 'novedad'];

        $formulario = Formulario::find($formularioId);
        if (!$formulario) {
            return response()->json(['message' => 'Formulario no encontrado.'], 404);
        }

        // Extraer semestre desde el nombre del formulario
        preg_match('/Encuesta de satisfacción docentes (\d{4})-(I|II)/i', $formulario->nombre, $coincidencias);
        $semestreExtraido = $coincidencias ? "{$coincidencias[1]}-{$coincidencias[2]}" : 'N/A';

        $encuestas = Encuesta::where('formulario_id', $formularioId)->get();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas registradas para este formulario.'], 404);
        }

        $estadisticas = $encuestas->groupBy('curso_docente')->map(function ($grupo, $docenteKey) use ($camposEvaluacion, $camposCurso) {
            [$evaluacionStats, $sumaEvaluacion] = $this->calcularEstadisticas($grupo, $camposEvaluacion);
            [$cursoStats, $sumaCurso] = $this->calcularEstadisticas($grupo, $camposCurso);

            $totalMaximosEvaluacion = count($camposEvaluacion) * 5;
            $totalMaximosCurso = count($camposCurso) * 5;

            $porcentajeEval = round(($sumaEvaluacion * 100) / $totalMaximosEvaluacion, 2);
            $vigesimalEval = round(($sumaEvaluacion * 20) / $totalMaximosEvaluacion, 2);
            $porcentajeCurso = round(($sumaCurso * 100) / $totalMaximosCurso, 2);
            $vigesimalCurso = round(($sumaCurso * 20) / $totalMaximosCurso, 2);

            return [
                'docente' => $docenteKey,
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
                'ciclo' => $grupo->pluck('ciclo')->first(),
            ];
        });

        $data = [
            'title' => 'Reporte de Evaluación Docente',
            'date' => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'estadisticas' => $estadisticas,
            'semestre' => $semestreExtraido,
        ];

        //return response()->json($data);
        $pdf = Pdf::loadView('reportes.evaluacionDocenteExcel', $data);
        return $pdf->download("reporte-evaluacion-docente-{$formularioId}.pdf");
    }

    public function obtenerEvaluacionDocenteDesdeExcelIndividual($formularioId, $docente)
    {
        $camposEvaluacion = ['motivacion', 'claridad', 'metodos', 'actitud'];
        $camposCurso = ['objetivos', 'material', 'expectativas', 'novedad'];

        // Obtener formulario para extraer semestre del nombre
        $formulario = Formulario::find($formularioId);

        if (!$formulario) {
            return response()->json(['message' => 'No se encontró el formulario con el ID proporcionado.'], 404);
        }

        $nombreFormulario = $formulario?->nombre ?? '';
        preg_match('/(\d{4})[-\s]?(I|II)/i', $nombreFormulario, $coincidencias);
        $semestreExtraido = $coincidencias ? "{$coincidencias[1]}-{$coincidencias[2]}" : 'N/A';

        // Obtener encuestas
        $encuestas = Encuesta::where('formulario_id', $formularioId)
            ->where('curso_docente', $docente)
            ->get();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas registradas para este formulario.'], 404);
        }

        $programa = $encuestas->pluck('programa')->first();

        $maestriasMap = [
            'MAESTRÍA EN DIRECCIÓN DE EMPRESAS' => 'MDE',
            'MAESTRÍA EN PREVENCION DE RIESGOS LABORALES Y AMBIENTALES' => 'MPRLA',
            'MAESTRÍA EN INGENIERÍA INDUSTRIAL' => 'MII',
            'MAESTRÍA EN SUPPLY CHAIN MANAGEMENT' => 'MSCM',
            'MAESTRIA EN PROJECT MANAGEMENT' => 'MPM',
            'DOCTORADO EN INGENIERÍA INDUSTRIAL' => 'DII',
            'DOCTORADO EN GERENCIA DE EMPRESAS' => 'DGE',
        ];

        $codigoMaestria = $maestriasMap[$programa] ?? null;

        $extraerCursoYSeccion = [$this, 'extraerCursoYSeccion'];


        // Agrupar por curso_docente
        $estadisticas = $encuestas->groupBy('curso_docente')->map(function ($grupo, $docenteKey) use ($camposEvaluacion, $camposCurso, $codigoMaestria, $extraerCursoYSeccion) {
            [$evaluacionStats, $sumaEvaluacion] = $this->calcularEstadisticas($grupo, $camposEvaluacion);
            [$cursoStats, $sumaCurso] = $this->calcularEstadisticas($grupo, $camposCurso);

            $totalMaximosEvaluacion = count($camposEvaluacion) * 5;
            $totalMaximosCurso = count($camposCurso) * 5;

            $porcentajeEval = round(($sumaEvaluacion * 100) / $totalMaximosEvaluacion, 2);
            $vigesimalEval = round(($sumaEvaluacion * 20) / $totalMaximosEvaluacion, 2);
            $porcentajeCurso = round(($sumaCurso * 100) / $totalMaximosCurso, 2);
            $vigesimalCurso = round(($sumaCurso * 20) / $totalMaximosCurso, 2);

            // Extraer nombre del curso
            [$cursoNombre, $seccion] = $extraerCursoYSeccion($docenteKey);


            $alumnosMatriculados = 0;

            if ($codigoMaestria) {
                $alumnos = AlumnosMat::where('cod_maestria', $codigoMaestria)
                    ->when($seccion !== null, fn($q) => $q->where('cod_seccion', $seccion))
                    ->get();

                $cursoNormalizado = $this->normalizarTexto($cursoNombre);

                foreach ($alumnos as $alumno) {
                    $asignaturaNormalizada = $this->normalizarTexto($alumno->des_asignatura);

                    // Comprobamos si hay una similitud razonable
                    similar_text($cursoNormalizado, $asignaturaNormalizada, $percent);

                    if ($percent >= 80) { // puedes ajustar el porcentaje según lo estricto que quieras
                        $alumnosMatriculados++;
                    }
                }
            }

            $totalEncuestados = $grupo->count();

            return [
                'docente' => $docenteKey,
                'total_respuestas' => $totalEncuestados,
                'porcentaje_encuestados' => $alumnosMatriculados > 0
                    ? round(($totalEncuestados * 100) / $alumnosMatriculados, 2) . '%'
                    : 'N/D',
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
            'date' => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'estadisticas' => $estadisticas,
            'semestre' => $semestreExtraido,
        ];

        //return response()->json($data);
        $pdf = Pdf::loadView('reportes.evaluacionDocenteExcelIndividual', $data);
        return $pdf->download("reporte-evaluacion-docente-individual-{$formularioId}.pdf");
    }

    public function obtenerEvaluacionMesaDesdeExcel($formularioId)
    {
        // Campos de evaluación para Mesa de Partes
        $camposMesaDePartes = ['soporte', 'comunicacion', 'tramites', 'respuesta'];

        $formulario = Formulario::find($formularioId);

        if (!$formulario) {
            return response()->json(['message' => 'No se encontró el formulario con el ID proporcionado.'], 404);
        }

        $encuestas = Encuesta::where('formulario_id', $formularioId)->get();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas registradas para este formulario.'], 404);
        }

        $nombreFormulario = $formulario?->nombre ?? '';
        preg_match('/(\d{4})[-\s]?(I|II)/i', $nombreFormulario, $coincidencias);
        $semestreExtraido = $coincidencias ? "{$coincidencias[1]}-{$coincidencias[2]}" : 'N/A';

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
            'semestre' => $semestreExtraido,
        ];

        $pdf = Pdf::loadView('reportes.evaluacionMesaDePartes', $data);
        return $pdf->download("reporte-evaluacion-mesa-de-partes-{$formularioId}.pdf");
    }

    private function calcularEstadisticas($grupo, array $campos): array
    {
        $total = 0;
        $resultados = [];

        // Obtener las preguntas
        $preguntas = EncuestaPreguntas::getPreguntas();

        foreach ($campos as $campo) {
            $valores = $grupo->pluck($campo)->filter(fn($v) => is_numeric($v));
            $promedio = $valores->avg() ?? 0;
            $total += $promedio;

            $resultados[] = [
                'pregunta' => $preguntas[$campo] ?? ucfirst($campo),
                'total_respuestas' => $valores->count(),
                'maximo' => 5,
                'obtenido' => round($promedio, 2),
                'porcentaje' => round(($promedio * 100) / 5, 2) . '%',
                'calificacion_vigesimal' => round(($promedio * 20) / 5, 2),
            ];
        }

        return [$resultados, $total];
    }

    private function extraerCursoYSeccion(string $docenteKey): array
    {
        $lastDash = strrpos($docenteKey, ' - ');
        $cursoConGrupo = $lastDash !== false ? substr($docenteKey, 0, $lastDash) : $docenteKey;

        // Detectar grupo (ej. "GRUPO A - CURSO...")
        $seccion = null;
        $cursoLimpio = $cursoConGrupo;

        if (preg_match('/^GRUPO\s+([A-Z])\s*-\s*(.+)$/i', $cursoConGrupo, $match)) {
            $letraGrupo = strtoupper($match[1]);
            $cursoLimpio = trim($match[2]);
            $seccion = match ($letraGrupo) {
                'A' => 1,
                'B' => 2,
                'C' => 3,
                'D' => 4,
                default => null
            };
        }

        return [$cursoLimpio, $seccion];
    }

    private function normalizarTexto($texto)
    {
        // Convert to uppercase and normalize accents using iconv
        $texto = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', mb_strtoupper($texto, 'UTF-8'));

        // Remove special characters and extra spaces
        $texto = preg_replace('/[^A-Z0-9 ]/u', '', $texto);
        $texto = preg_replace('/\s+/', ' ', $texto);

        return trim($texto);
    }


    /*
        Funciones para las estadisticas
    */

    public function estadisticasGenerales($formularioId)
    {
        $encuestas = Encuesta::where('formulario_id', $formularioId)->get();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay datos disponibles para este formulario.'], 404);
        }

        $campos = [
            'motivacion',
            'claridad',
            'metodos',
            'actitud',
            'objetivos',
            'material',
            'expectativas',
            'novedad',
            'soporte',
            'comunicacion',
            'tramites',
            'respuesta',
        ];

        // Promedios generales
        $promedios = [];
        foreach ($campos as $campo) {
            $promedios[$campo] = round($encuestas->pluck($campo)->avg(), 2);
        }

        // Índice de satisfacción
        $indiceSatisfaccion = round(array_sum($promedios) / count($campos), 2);

        // Distribución por pregunta
        $distribucion = [];
        foreach ($campos as $campo) {
            $distribucion[$campo] = DB::table('encuestas')
                ->where('formulario_id', $formularioId)
                ->select($campo, DB::raw('count(*) as total'))
                ->groupBy($campo)
                ->orderBy($campo)
                ->pluck('total', $campo);
        }

        // Total estimado de encuestados (dividido entre 4 como mencionaste)
        $totalEncuestas = $encuestas->count();
        $totalEstudiantes = $totalEncuestas > 0 ? ceil($totalEncuestas / 4) : 0;

        // Resultado final
        return response()->json([
            'promedios' => $promedios,
            'indice_satisfaccion' => $indiceSatisfaccion,
            'distribucion' => $distribucion,
            'total_encuestas' => $totalEncuestas,
            'total_estudiantes_estimado' => $totalEstudiantes,
        ]);
    }

    public function estadisticasPorProgramaGeneral($formularioId)
    {
        $camposDocente = [
            'motivacion',
            'claridad',
            'metodos',
            'actitud',
        ];

        $camposCurso = [
            'objetivos',
            'material',
            'expectativas',
            'novedad',
        ];

        $camposUnidad = [
            'soporte',
            'comunicacion',
            'tramites',
            'respuesta',
        ];

        $estadisticas = Encuesta::where('formulario_id', $formularioId)
            ->select('programa', ...array_map(function ($campo) {
                return DB::raw("AVG($campo) as $campo");
            }, [...$camposDocente, ...$camposCurso, ...$camposUnidad]))
            ->groupBy('programa')
            ->get();

        $datos = $estadisticas->map(function ($item) use ($camposDocente, $camposCurso, $camposUnidad, $formularioId) {

            $promedioGeneralDocente = collect($camposDocente)->map(fn($campo) => $item->$campo)->avg();
            $promedioGeneralCurso = collect($camposCurso)->map(fn($campo) => $item->$campo)->avg();
            $promedioGeneralUnidad = collect($camposUnidad)->map(fn($campo) => $item->$campo)->avg();

            // ✅ Calcular porcentaje por ciclo dentro de ese programa
            $totalPorPrograma = Encuesta::where('formulario_id', $formularioId)
                ->where('programa', $item->programa)
                ->count();

            $ciclos = Encuesta::where('formulario_id', $formularioId)
                ->where('programa', $item->programa)
                ->select('ciclo', DB::raw('count(*) as total'))
                ->groupBy('ciclo')
                ->pluck('total', 'ciclo');

            $porcentajePorCiclo = $ciclos->map(fn($total) => round(($total / $totalPorPrograma) * 100, 2));

            return [
                'programa' => $item->programa,
                'promedios_docente' => collect($camposDocente)->mapWithKeys(fn($campo) => [$campo => round($item->$campo, 2)]),
                'promedios_curso' => collect($camposCurso)->mapWithKeys(fn($campo) => [$campo => round($item->$campo, 2)]),
                'promedios_unidad' => collect($camposUnidad)->mapWithKeys(fn($campo) => [$campo => round($item->$campo, 2)]),
                'satisfaccion_docente' => round($promedioGeneralDocente, 2),
                'satisfaccion_curso' => round($promedioGeneralCurso, 2),
                'satisfaccion_unidad' => round($promedioGeneralUnidad, 2),
                'porcentaje_por_ciclo' => $porcentajePorCiclo,
            ];
        });

        return response()->json($datos);
    }
}
