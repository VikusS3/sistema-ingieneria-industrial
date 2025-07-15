<?php

namespace App\Http\Controllers;

use App\Exports\EvaluacionDocenteExport;
use App\Exports\ReporteGeneralCursoExport;
use Illuminate\Http\Request;
use App\Models\AlumnosMat;
use App\Models\Encuesta;
use App\Models\Formulario;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Support\Collection;
use Barryvdh\DomPDF\Facade\Pdf;
use Maatwebsite\Excel\Facades\Excel;

class EncuestaCursoController extends Controller
{
    /**
     * Mapeo de nombres de maestría a códigos.
     * @var array
     */
    private const MAESTRIAS_MAP = [
        'MAESTRÍA EN DIRECCIÓN DE EMPRESAS' => 'MDE',
        'MAESTRÍA EN PREVENCION DE RIESGOS LABORALES Y AMBIENTALES' => 'MPRLA',
        'MAESTRÍA EN INGENIERÍA INDUSTRIAL' => 'MII',
        'MAESTRÍA EN SUPPLY CHAIN MANAGEMENT' => 'MSCM',
        'MAESTRIA EN PROJECT MANAGEMENT' => 'MPM', //le quite la tilde a la I
        'DOCTORADO EN INGENIERÍA INDUSTRIAL' => 'DII',
        'DOCTORADO EN GERENCIA DE EMPRESAS' => 'DGE',
    ];

    /**
     * Mapeo de nombres de ciclo a números.
     * @var array
     */
    private const CICLO_MAP = [
        'CICLO VI' => 6,
        'CICLO V'  => 5,
        'CICLO IV' => 4,
        'CICLO III' => 3,
        'CICLO II' => 2,
        'CICLO I'  => 1,
    ];

    /**
     * Genera un reporte general de cursos a partir de las encuestas de un formulario.
     *
     * @param int $formularioId
     * @return JsonResponse|Response
     */
    public function generarReporteGeneralCursos(int $formularioId)
    {
        $formulario = Formulario::find($formularioId);

        if (!$formulario) {
            return response()->json(['message' => 'Formulario no encontrado.'], 404);
        }

        $semestreExtraido = $this->obtenerSemestre($formulario->nombre);

        $encuestas = Encuesta::where('formulario_id', $formularioId)->get();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas registradas.'], 404);
        }

        $agrupados = $encuestas->groupBy('curso_docente');
        $resultados = [];

        foreach ($agrupados as $cursoDocenteKey => $grupo) {
            $resultados[] = $this->procesarGrupoDeEncuestas($cursoDocenteKey, $grupo);
        }

        // Si quieres generar un PDF, descomenta el siguiente bloque

        $pdf = Pdf::loadView('reportes.evaluacionCurso', [
            'semestre' => $semestreExtraido,
            'reporte' => $resultados,
        ]);

        return $pdf->download("reporte-evaluacion-curso-{$formularioId}.pdf");


        //return response()->json($resultados);
    }

    /**
     * Procesa un grupo de encuestas para un curso y docente.
     *
     * @param string $cursoDocenteKey
     * @param Collection $grupo
     * @return array
     */
    private function procesarGrupoDeEncuestas(string $cursoDocenteKey, Collection $grupo): array
    {
        // 1. Extraer curso, docente y sección
        [$cursoNombre, $seccion, $docente] = $this->extraerCursoSeccionYDocente($cursoDocenteKey);
        $cursoNormalizado = $this->normalizarTexto($cursoNombre); // Normalizar una vez

        // 2. Obtener el programa y su código
        $programa = $grupo->pluck('programa')->first();
        $codMaestria = self::MAESTRIAS_MAP[$programa] ?? null;

        // 3. Limpiar y obtener el número de ciclo
        $ciclo = $this->limpiarYObtenerCiclo($grupo);

        // 4. LÓGICA CORREGIDA: Determinar si el curso es selectivo a través de la tabla de matriculados
        $esCursoSelectivo = false;
        if ($codMaestria) {
            // Intentamos encontrar un alumno matriculado para este curso que sea selectivo
            // Buscamos alumnos de esta maestría y sección con cod_grupo 'GE' y ciclo 0
            $querySelectivoCheck = AlumnosMat::where('cod_maestria', $codMaestria)
                ->where('cod_grupo', 'GE')
                ->where('num_ciclo_ano_asig', 0)
                ->when($seccion !== null, fn($q) => $q->where('cod_seccion', $seccion))
                ->get(); // Obtener los resultados para iterar

            foreach ($querySelectivoCheck as $alumnoSelectivo) {
                $asignaturaSelectivaNormalizada = $this->normalizarTexto($alumnoSelectivo->des_asignatura);
                similar_text($cursoNormalizado, $asignaturaSelectivaNormalizada, $percent);
                if ($percent >= 80) { // Si la similitud es alta, es un curso selectivo
                    $esCursoSelectivo = true;
                    break;
                }
            }
        }

        // 5. Ajustar el ciclo para el filtro de la base de datos
        // Si es selectivo (detectado por la consulta a AlumnosMat), forzamos el ciclo a 0 para el filtro.
        $cicloParaFiltrar = $esCursoSelectivo ? 0 : $ciclo;

        // 6. Buscar alumnos matriculados con la lógica actualizada
        $alumnosMatriculados = $this->contarAlumnosMatriculados(
            $codMaestria,
            $seccion,
            $cicloParaFiltrar,
            $cursoNombre, // Se pasa el nombre original, la normalización se hace dentro
            $esCursoSelectivo
        );

        // 7. Calcular estadísticas de respuesta
        $respuestas = $grupo->count();
        $porcentajeRespondidas = $alumnosMatriculados > 0
            ? round(($respuestas * 100) / $alumnosMatriculados, 2)
            : 0;
        $porcentajeFaltantes = 100 - $porcentajeRespondidas;

        return [
            'curso' => $cursoNombre,
            'docente' => $docente,
            'respuestas' => $respuestas,
            'matriculados' => $alumnosMatriculados,
            'porcentaje_respondidas' => $porcentajeRespondidas . '%',
            'porcentaje_faltantes' => $porcentajeFaltantes . '%',
            'ciclo' => $ciclo, // Se mantiene el ciclo extraído de la encuesta para el reporte
            'programa' => $programa,
            'seccion' => $seccion,
            'es_selectivo' => $esCursoSelectivo, // Indicador de si se detectó como selectivo
        ];
    }

    /**
     * Extrae el semestre del nombre del formulario.
     *
     * @param string|null $nombreFormulario
     * @return string
     */
    private function obtenerSemestre(?string $nombreFormulario): string
    {
        if (preg_match('/(\d{4})[-\s]?(I|II)/i', $nombreFormulario ?? '', $coincidencias)) {
            return "{$coincidencias[1]}-{$coincidencias[2]}";
        }
        return 'N/A';
    }

    /**
     * Limpia y obtiene el número de ciclo a partir de un grupo de encuestas.
     *
     * @param Collection $grupo
     * @return int|null
     */
    private function limpiarYObtenerCiclo(Collection $grupo): ?int
    {
        $cicloOriginal = strtoupper(trim($grupo->pluck('ciclo')->first() ?? ''));

        foreach (self::CICLO_MAP as $label => $num) {
            if (str_contains($cicloOriginal, $label)) {
                return $num;
            }
        }

        return null;
    }

    /**
     * Cuenta el número de alumnos matriculados que coinciden con los criterios.
     *
     * @param string|null $codMaestria
     * @param int|null $seccion
     * @param int|null $ciclo
     * @param string $cursoNombre
     * @param bool $esCursoSelectivo
     * @return int
     */
    private function contarAlumnosMatriculados(?string $codMaestria, ?int $seccion, ?int $ciclo, string $cursoNombre, bool $esCursoSelectivo = false): int
    {
        if (!$codMaestria) {
            return 0;
        }

        $query = AlumnosMat::where('cod_maestria', $codMaestria);

        // Agregamos el filtro para la sección
        if ($seccion !== null) {
            $query->where('cod_seccion', $seccion);
        }

        // Aplicamos la lógica para cursos selectivos o regulares
        if ($esCursoSelectivo) {
            // Si es un curso selectivo, el ciclo debe ser 0 y el cod_grupo 'GE'
            $query->where('num_ciclo_ano_asig', 0)
                ->where('cod_grupo', 'GE');
        } else {
            // Si no es un curso selectivo, aplicamos el filtro de ciclo normal
            // Y aseguramos que NO sea un curso con cod_grupo 'GE'
            if ($ciclo !== null) {
                $query->where(function ($q) use ($ciclo) {
                    if ($ciclo == 0) {
                        $q->whereIn('num_ciclo_ano_asig', [0, 1]); // Tratar 0 como 1 para ciclos regulares
                    } else {
                        $q->where('num_ciclo_ano_asig', $ciclo);
                    }
                });
            }
            // Excluir explícitamente los cursos con cod_grupo 'GE' para búsquedas de cursos regulares
            // Esto es crucial para que el curso "GESTIÓN DE PROYECTOS" no se cuente como regular si tiene un GE.
            $query->where(function ($q) {
                $q->whereNull('cod_grupo')->orWhere('cod_grupo', '!=', 'GE');
            });
        }

        $alumnos = $query->get(); // Ejecutar la consulta

        $cursoNormalizado = $this->normalizarTexto($cursoNombre);
        $alumnosMatriculados = 0;

        foreach ($alumnos as $alumno) {
            $asignaturaNormalizada = $this->normalizarTexto($alumno->des_asignatura);
            similar_text($cursoNormalizado, $asignaturaNormalizada, $percent);
            if ($percent >= 80) { // Umbral de similitud
                $alumnosMatriculados++;
            }
        }

        return $alumnosMatriculados;
    }

    /**
     * Extrae el nombre del curso, la sección y el docente de la clave.
     *
     * @param string $docenteKey
     * @return array
     */
    private function extraerCursoSeccionYDocente(string $docenteKey): array
    {
        $docente = 'Desconocido';
        $cursoConGrupo = $docenteKey;
        $seccion = null;

        // Separar el docente del curso
        $lastDash = strrpos($docenteKey, ' - ');
        if ($lastDash !== false) {
            $cursoConGrupo = substr($docenteKey, 0, $lastDash);
            $docente = substr($docenteKey, $lastDash + 3);
        }

        // Extraer la sección del nombre del curso (GRUPO A, GRUPO 1, etc.)
        $cursoLimpio = $cursoConGrupo;
        if (preg_match('/GRUPO\s+([A-Z\d])\s*-\s*(.*)/i', $cursoConGrupo, $match)) {
            $grupoLetraNum = strtoupper($match[1]);
            $cursoLimpio = trim($match[2]);
            $seccion = match ($grupoLetraNum) {
                'A', '1' => 1,
                'B', '2' => 2,
                'C', '3' => 3,
                'D', '4' => 4,
                default => null
            };
        }

        return [$cursoLimpio, $seccion, $docente];
    }

    /**
     * Normaliza un texto para comparaciones (elimina acentos, mayúsculas, etc.).
     *
     * @param string|null $texto
     * @return string
     */
    private function normalizarTexto(?string $texto): string
    {
        if (empty($texto)) {
            return '';
        }
        // Convierte a mayúsculas y normaliza acentos e ignora caracteres especiales
        $texto = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', mb_strtoupper($texto, 'UTF-8'));
        // Elimina caracteres que no sean letras, números o espacios
        $texto = preg_replace('/[^A-Z0-9 ]/u', '', $texto);
        // Reemplaza múltiples espacios por uno solo
        $texto = preg_replace('/\s+/', ' ', $texto);
        return trim($texto);
    }

    /**
     * Calcula estadísticas de un conjunto de encuestas para un campo específico.
     *
     * @param Collection $grupo
     * @param array $campos
     * @return array
     */
    private function calcularEstadisticas(Collection $grupo, array $campos): array
    {
        $suma = 0;
        $stats = [];

        foreach ($campos as $campo) {
            $stats[$campo] = $grupo->avg($campo);
            $suma += $stats[$campo];
        }

        return [$stats, $suma];
    }

    public function exportarReporteGeneralCursosExcel(int $formularioId)
    {
        $formulario = Formulario::find($formularioId);

        if (!$formulario) {
            return response()->json(['message' => 'Formulario no encontrado.'], 404);
        }

        $semestreExtraido = $this->obtenerSemestre($formulario->nombre);

        $encuestas = Encuesta::where('formulario_id', $formularioId)->get();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas registradas.'], 404);
        }

        $agrupados = $encuestas->groupBy('curso_docente');
        $resultados = [];

        foreach ($agrupados as $cursoDocenteKey => $grupo) {
            $resultados[] = $this->procesarGrupoDeEncuestas($cursoDocenteKey, $grupo);
        }

        $nombreArchivo = "reporte-general-cursos-{$formularioId}.xlsx";

        //return response()->json($resultados);
        return Excel::download(new ReporteGeneralCursoExport($resultados), $nombreArchivo);
    }

    //reporte para sabe Programa, curso, sección, ciclo, docente, nota final(porcentaje) menos de 75% en rojo EXCEL Ordenar por aprobados
    public function exportarReporteGeneralDocentesExcel(int $formularioId)
    {
        $formulario = Formulario::find($formularioId);

        if (!$formulario) {
            return response()->json(['message' => 'Formulario no encontrado.'], 404);
        }

        $semestreExtraido = $this->obtenerSemestre($formulario->nombre);

        $encuestas = Encuesta::where('formulario_id', $formularioId)->get();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas registradas.'], 404);
        }

        $agrupados = $encuestas->groupBy('curso_docente');
        $resultados = [];

        foreach ($agrupados as $cursoDocenteKey => $grupo) {
            $procesado = $this->procesarGrupoDeEncuestas($cursoDocenteKey, $grupo);

            // Calcular las estadísticas usando los mismos campos que en obtenerEvaluacionDocenteDesdeExcelIndividual
            $camposEvaluacion = ['motivacion', 'claridad', 'metodos', 'actitud'];
            $camposCurso = ['objetivos', 'material', 'expectativas', 'novedad'];

            [$evaluacionStats, $sumaEvaluacion] = $this->calcularEstadisticas($grupo, $camposEvaluacion);
            [$cursoStats, $sumaCurso] = $this->calcularEstadisticas($grupo, $camposCurso);

            $totalMaximosEvaluacion = count($camposEvaluacion) * 5;
            $totalMaximosCurso = count($camposCurso) * 5;

            $porcentajeEval = round(($sumaEvaluacion * 100) / $totalMaximosEvaluacion, 2);
            $porcentajeCurso = round(($sumaCurso * 100) / $totalMaximosCurso, 2);

            // Calcular la nota final como el promedio de los porcentajes de evaluación y curso
            $nota_final = round(($porcentajeEval + $porcentajeCurso) / 2, 2);

            $resultados[] = [
                'programa' => $procesado['programa'] ?? '',
                'curso' => $procesado['curso'] ?? '',
                'seccion' => $procesado['seccion'] ?? '',
                'ciclo' => $procesado['ciclo'] ?? $semestreExtraido,
                'docente' => $procesado['docente'] ?? '',
                'nota_final' => $nota_final
            ];
        }

        // Ordenar por nota final de mayor a menor
        usort($resultados, function ($a, $b) {
            return $b['nota_final'] <=> $a['nota_final'];
        });

        $nombreArchivo = "reporte-general-docentes-{$formularioId}.xlsx";
        return Excel::download(new EvaluacionDocenteExport($resultados), $nombreArchivo);
    }
}
