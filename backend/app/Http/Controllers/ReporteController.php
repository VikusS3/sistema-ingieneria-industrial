<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use App\Models\AlumnoExcel;
use App\Models\AlumnosInscritos;
use App\Models\Curso;
use App\Models\Delegado;
use App\Models\Eventos;
use App\Models\Programa;
use App\Models\Silabus;
use App\Models\MesaDeAyuda;
use App\Models\Vacante;
use App\Models\SeguimientoDocente;
use Illuminate\Support\Collection;
use Barryvdh\DomPDF\Facade\Pdf as PDF;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Carbon\Carbon;

class ReporteController extends Controller
{
    /**
     * Helper: current date/time in Lima timezone formatted.
     */
    private function currentDateLima(string $format = 'd-m-Y'): string
    {
        return Carbon::now('America/Lima')->format($format);
    }

    /**
     * Helper: Create a PDF instance with common options applied.
     * Optionally set paper size and orientation.
     */
    private function pdf(string $view, array $data, ?string $paper = null, ?string $orientation = null)
    {
        $pdf = PDF::loadView($view, $data);
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);
        $pdf->set_option('isRemoteEnabled', true);
        if ($paper !== null) {
            $pdf->setPaper($paper, $orientation ?? 'portrait');
        }
        return $pdf;
    }

    /*Reportes para los silabos */
    public function obtenerReporteSilabus()
    {
        $reporte = Silabus::with('docente', 'programa', 'curso', 'semestre')->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron silabos'], 404);
        }
        return response()->json($reporte);
    }

    public function obtenerSilabusNoEntregados()
    {
        $silabus = Silabus::with('docente', 'programa', 'curso', 'semestre')
            ->where('entregado', 0)
            ->get();

        $data = [
            'title' => 'Reporte de silabus no entregados',
            'date'  => $this->currentDateLima('d-m-Y'),
            'silabus' => $silabus
        ];

        $pdf = $this->pdf('reportes.silabus', $data);
        return $pdf->download('reporte-silabus-no-entregados.pdf');
    }

    public function obtenerReporteSilabusEntregadosPdf()
    {
        $silabus = Silabus::with('docente', 'programa', 'curso', 'semestre')
            ->where('entregado', 1)
            ->get();

        $data = [
            'title' => 'Reporte de silabus entregados',
            'date'  => $this->currentDateLima('d-m-Y'),
            'silabus' => $silabus
        ];

        $pdf = $this->pdf('reportes.silabus', $data);
        return $pdf->download('reporte-silabus-entregados.pdf');
    }

    public function obtenerSilabusEntregadosPorPrograma($codigoPrograma)
    {
        // Buscar el programa por su nombre
        $programa = Programa::where('codigo', $codigoPrograma)->first();

        if (!$programa) {
            return response()->json(['message' => 'Programa no encontrado'], 404);
        }

        // Obtener los silabus entregados para ese programa
        $silabus = Silabus::with('docente', 'programa', 'curso', 'semestre')
            ->where('entregado', 1)
            ->where('id_programa', $programa->id_programa)
            ->get();

        // Preparar los datos para el reporte
        $data = [
            'title' => "Reporte de silabus entregados para el programa {$programa->nombre}",
            'date'  => $this->currentDateLima('d-m-Y'),
            'silabus' => $silabus,
            'nombrePrograma' => $programa->nombre,
        ];

        // Generar el PDF
        $pdf = $this->pdf('reportes.silabusPrograma', $data);

        return $pdf->download("reporte-silabus-entregados-{$programa->nombre}.pdf");
    }


    /*Fin de los reportes que involucran a los silabus */

    /* ==================================================================================================== */

    /*Reportes para los delegados */
    public function obtenerReporteDelegados()
    {
        $reporte = Delegado::orderBy('nombre', 'asc')->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron delegados'], 404);
        }
        return response()->json($reporte);
    }

    public function obtenerReporteDelegadosActivosPdf()
    {
        $delegados = Delegado::where('estado', 'activo')->orderBy('nombre', 'asc')->get();
        $data = [
            'title' => 'Reporte de delegados activos',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'delegados' => $delegados
        ];

        $pdf = PDF::loadView('reportes.delegados', $data);
        // $pdf->setPaper('A4', 'landscape');  // Puede usar 'portrait' si prefieres vertical
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);
        $pdf->set_option('isRemoteEnabled', true);
        return $pdf->download('reporte-delegados-activos.pdf');
    }

    public function obtenerReporteDelegadosPorSemestre($semestre)
    {
        $delegados = Delegado::where('semestre', $semestre)->orderBy('nombre', 'asc')->get();
        if ($delegados->isEmpty()) {
            return response()->json(['message' => 'No se encontraron delegados para el semestre indicado'], 404);
        }

        $data = [
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'semestre' => $semestre,
            'title' => 'Reporte de delegados por semestre',
            'delegados' => $delegados
        ];

        $pdf = PDF::loadView('reportes.delegadosSemestre', $data);
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);
        $pdf->set_option('isRemoteEnabled', true);
        return $pdf->download("reporte-delegados-{$semestre}.pdf");
    }

    /*Fin de los reportes que involucran a los delegados */

    /* ==================================================================================================== */

    /*Reportes para los cursos */
    public function obtenerReporteCursos()
    {
        $reporte = Curso::with('programa', 'delegado')->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron cursos'], 404);
        }
        return response()->json($reporte);
    }

    public function obtenerReporteCursosPdf($codigoPrograma)
    {
        // Obtén el programa según el código
        $programa = Programa::where('codigo', $codigoPrograma)->first();

        // Verificar si el programa existe
        if (!$programa) {
            return response()->json(['message' => 'Programa no encontrado'], 404);
        }

        // Obtén los cursos relacionados con el programa
        $reporte = Curso::with([
            'programa',
            'delegado',
            'horarios' => function ($query) {
                $query->select('id_horario', 'id_curso', 'link_meet', 'id_docente')
                    ->with('docente')
                    ->limit(1);
            }
        ])
            ->where('id_programa', $programa->id_programa)
            ->get();

        // Datos para la plantilla
        $data = [
            'title' => "Reporte de cursos {$programa->nombre}",
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'cursos' => $reporte,
            'nombrePrograma' => $programa->nombre,
        ];

        // Generación del PDF usando la vista genérica
        $pdf = PDF::loadView('reportes.cursos', $data);
        // Configuración opcional del PDF
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);
        $pdf->set_option('isRemoteEnabled', true);

        // Descargar el archivo PDF con un nombre dinámico basado en el programa
        return $pdf->download("reporte-cursos-{$codigoPrograma}.pdf");
    }

    /*Report de Eventos */
    public function obtenerReporteEventosPdf()
    {
        $data = [
            'title' => 'Reporte de eventos',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'eventos' => Eventos::all()
        ];

        $pdf = PDF::loadView('reportes.eventos', $data);

        return $pdf->download('reporte-eventos.pdf');
    }

    public function obtenerEventosPorMesyAño($mes, $año)
    {
        $eventos = Eventos::whereMonth('dia', $mes)
            ->whereYear('dia', $año)
            ->get();

        if ($eventos->isEmpty()) {
            return response()->json(['message' => 'No se encontraron eventos para el mes y año indicados'], 404);
        }

        $data = [
            'title' => 'Reporte de eventos',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'mes' => $mes,
            'año' => $año,
            'eventos' => $eventos
        ];

        $pdf = PDF::loadView('reportes.eventosMY', $data);

        return $pdf->download("reporte-eventos-{$mes}-{$año}.pdf");
    }

    /*
        Reporte de mesa de ayuda
    */

    public function getSolicitudesMesaDeAyudaAbiertasPdf()
    {
        $solicitudes = MesaDeAyuda::where('estado', 'abierto')->get();

        $data = [
            'title' => 'Reporte de solicitudes de mesa de ayuda abiertas',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'solicitudes' => $solicitudes
        ];

        $pdf = PDF::loadView('reportes.mesaDeAyuda', $data);
        // $pdf->setPaper('A4', 'landscape');

        return $pdf->download('reporte-mesa-de-ayuda-abiertas.pdf');
    }

    public function getSolicitudesMesaDeAyudaCerradasPdf()
    {
        $solicitudes = MesaDeAyuda::where('estado', 'cerrado')->get();

        $data = [
            'title' => 'Reporte de solicitudes de mesa de ayuda cerradas',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'solicitudes' => $solicitudes
        ];

        $pdf = PDF::loadView('reportes.mesaDeAyudaCerradas', $data);
        $pdf->setPaper('A4', 'landscape');

        return $pdf->download('reporte-mesa-de-ayuda-cerradas.pdf');
    }

    public function getSolicitudesMesaDeAyudaMesyAñoPdf($mes, $año)
    {
        $solicitudes = MesaDeAyuda::whereMonth('created_at', $mes)
            ->whereYear('created_at', $año)
            ->get();


        $data = [
            'title' => 'Reporte de solicitudes de mesa de ayuda',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'mes' => $mes,
            'año' => $año,
            'solicitudes' => $solicitudes
        ];

        $pdf = PDF::loadView('reportes.mesaDeAyudaMY', $data);
        $pdf->setPaper('A4', 'landscape');

        return $pdf->download("reporte-mesa-de-ayuda-{$mes}-{$año}.pdf");
    }

    //!se cambio del campo id al campo nombres_apellidos
    public function getSolicitudFichaTecnicaPdf($nombres_apellidos)
    {
        $solicitud = MesaDeAyuda::where('nombres_apellidos', $nombres_apellidos)->first();
        if (!$solicitud) {
            return response()->json(['message' => 'No se encontró la solicitud de mesa de ayuda'], 404);
        }

        $data = [
            'title' => 'Solicitud de mesa de ayuda',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'solicitud' => $solicitud
        ];

        $pdf = PDF::loadView('reportes.fichaMesaDeAyuda', $data);
        $pdf->setPaper('A4', 'portrait');

        return $pdf->download("solicitud-mesa-de-ayuda-{$nombres_apellidos}.pdf");
    }

    /*Fin de los reportes que involucran a los mesa de ayuda */

    /* ==================================================================================================== */


    /*Reportes para los alumnos inscritos */

    public function obtenerAlumnosInscritosPdf()
    {
        $alumnos = AlumnosInscritos::orderBy('apellido_paterno', 'asc')->get();
        if ($alumnos->isEmpty()) {
            return response()->json(['message' => 'No se encontraron alumnos inscritos'], 404);
        }

        $cantidad = $alumnos->count();

        $data = [
            'title' => 'Reporte de alumnos inscritos',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'cantidad' => $cantidad,
            'alumnos' =>  $alumnos
        ];

        $pdf = PDF::loadView('reportes.alumnosInscritos', $data);

        return $pdf->download('reporte-alumnos.pdf');
    }

    public function obtenerDatosAlumnosInscritosPdf($semestre)
    {

        $alumnos = AlumnosInscritos::select('programa', 'nombres', 'apellido_paterno', 'apellido_materno', 'bachiller', 'universidad_bachiller', 'cargo_actual')
            ->where('semestre', $semestre)
            ->orderBy('nombres', 'asc')
            ->get();

        if ($alumnos->isEmpty()) {
            return response()->json(['message' => 'No se encontraron alumnos inscritos'], 404);
        }

        $cantidad = $alumnos->count();

        $data = [
            'title' => 'Reporte de alumnos inscritos',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'cantidad' => $cantidad,
            'alumnos' =>  $alumnos
        ];

        $pdf = PDF::loadView('reportes.alumnosInscritosDatos', $data);

        $pdf->setPaper('A4', 'landscape');


        return $pdf->download('reporte-alumnos.pdf');
    }

    public function obtenerAlumnosInscritosPorProgramaSemestre($semestre)
    {
        $reporte = DB::table('alumnos_inscritos as a')
            ->selectRaw('TRIM(BOTH " -" FROM a.programa) as programa, COUNT(*) as total_postulantes')
            ->where('a.semestre', $semestre)
            ->groupBy('programa')
            ->get();

        $reporte = $reporte->map(function ($item) {
            $programaLimpio = preg_replace('/\s*-\s*$/', '', trim($item->programa)); // Eliminar guiones y espacios al final

            $vacantes = Vacante::where('programa', $programaLimpio)->first();
            $vacantesDisponibles = $vacantes ? $vacantes->vacantes_disponibles : 0;
            $porcentaje = $vacantesDisponibles > 0 ? ($item->total_postulantes / $vacantesDisponibles) * 100 : 0;

            return [
                'programa' => $programaLimpio,
                'total_postulantes' => $item->total_postulantes,
                'vacantes' => $vacantesDisponibles,
                'porcentaje_cumplimiento' => round($porcentaje, 2) . '%',
            ];
        });

        return response()->json($reporte);
    }

    public function obtenerAlumnosInscritosPorProgramaSemestrePdf($semestre)
    {
        $reporte = DB::table('alumnos_inscritos as a')
            ->selectRaw('TRIM(BOTH " -" FROM a.programa) as programa, COUNT(*) as total_postulantes')
            ->where('a.semestre', $semestre)
            ->groupBy('programa')
            ->get();

        $totalVacantes = 0;
        $totalPostulantes = 0;
        $totalVacantesFaltantes = 0; // Nueva variable para acumular correctamente

        $reporte = $reporte->map(function ($item) use (&$totalVacantes, &$totalPostulantes, &$totalVacantesFaltantes) {
            $programaLimpio = preg_replace('/\s*-\s*$/', '', trim($item->programa));

            $vacantes = Vacante::where('programa', $programaLimpio)->first();
            $vacantesDisponibles = $vacantes ? $vacantes->vacantes_disponibles : 0;
            $porcentaje = $vacantesDisponibles > 0 ? ($item->total_postulantes / $vacantesDisponibles) * 100 : 0;

            $totalVacantes += $vacantesDisponibles;
            $totalPostulantes += $item->total_postulantes;

            // Se acumulan correctamente solo los valores positivos de vacantes faltantes
            $vacantesFaltantes = max(0, $vacantesDisponibles - $item->total_postulantes);
            $totalVacantesFaltantes += $vacantesFaltantes;

            return [
                'programa' => $programaLimpio,
                'total_postulantes' => $item->total_postulantes,
                'vacantes' => $vacantesDisponibles,
                'porcentaje_cumplimiento' => round($porcentaje),
                'vacantes_faltantes' => $vacantesFaltantes // Correcto a nivel individual
            ];
        });

        $totalPorcentajeCumplimiento = $totalVacantes > 0 ? ($totalPostulantes / $totalVacantes) * 100 : 0;

        $data = [
            'title' => 'Reporte Vacantes Semestre',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'semestre' => $semestre,
            'reporte' => $reporte,
            'total_vacantes' => $totalVacantes,
            'total_postulantes' => $totalPostulantes,
            'vacantes_faltantes' => $totalVacantesFaltantes, // Ahora coincide con la suma correcta
            'total_porcentaje_cumplimiento' => round($totalPorcentajeCumplimiento)
        ];

        $pdf = PDF::loadView('reportes.alumnosInscritosProgramaSemestreVacantes', $data);

        return $pdf->download("reporte-alumnos-{$semestre}.pdf");
    }

    public function obtenerAlumnosInscritosPdfPorSemestre($semestre)
    {
        $alumnos = AlumnosInscritos::where('semestre', $semestre)->orderBy('apellido_paterno', 'asc')->get();


        $cantidad = $alumnos->count();

        $data = [
            'title' => 'Reporte de alumnos inscritos por semestre',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'semestre' => $semestre,
            'cantidad' => $cantidad,
            'alumnos' =>  $alumnos
        ];

        $pdf = PDF::loadView('reportes.alumnosInscritosSemestre', $data);

        return $pdf->download("reporte-alumnos-{$semestre}.pdf");
    }

    /*
        Funcion para normalizar el nombre de la carrera
    */
    public function obtenerAlumnosInscritosCarrerasPdf($semestre)
    {
        $alumnos = AlumnosInscritos::where('semestre', $semestre)->get();

        // Primero recolectamos todas las variantes
        $variantesCarreras = [];
        foreach ($alumnos as $alumno) {
            $bachiller = trim($alumno->bachiller);
            if (!empty($bachiller)) {
                $variantesCarreras[] = $bachiller;
            }
        }

        // Agrupamos las variantes similares
        $gruposCarreras = $this->agruparCarrerasSimilares(array_unique($variantesCarreras));

        // Contamos alumnos por grupo normalizado
        $conteoCarreras = [];
        foreach ($alumnos as $alumno) {
            $bachiller = trim($alumno->bachiller);
            if (empty($bachiller)) {
                $grupo = 'NO ESPECIFICADO';
            } else {
                $grupo = $this->encontrarGrupoCarrera($bachiller, $gruposCarreras);
            }

            if (!isset($conteoCarreras[$grupo])) {
                $conteoCarreras[$grupo] = [
                    'count' => 0,
                    'variantes' => []
                ];
            }

            $conteoCarreras[$grupo]['count']++;
            $conteoCarreras[$grupo]['porcentaje'] = round(($conteoCarreras[$grupo]['count'] / $alumnos->count()) * 100, 2);

            if (!in_array($bachiller, $conteoCarreras[$grupo]['variantes'])) {
                $conteoCarreras[$grupo]['variantes'][] = $bachiller;
            }
        }

        // Ordenar por cantidad descendente
        uasort($conteoCarreras, function ($a, $b) {
            return $b['count'] <=> $a['count'];
        });



        $data = [
            'title' => 'Reporte de alumnos inscritos por carreras',
            'date' => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'semestre' => $semestre,
            'conteoCarreras' => $conteoCarreras,
            'totalAlumnos' => $alumnos->count()
        ];

        //return response()->json($data);
        $pdf = PDF::loadView('reportes.alumnosInscritosCarreras', $data);
        return $pdf->download("reporte-alumnos-{$semestre}.pdf");
    }

    protected function agruparCarrerasSimilares($carreras)
    {
        $grupos = [];

        // Palabras clave para identificar grupos
        $palabrasClave = [
            'ADMINISTRACION DE EMPRESAS' => 'Administración de Empresas',
            'ADMINISTRACION DE NEGOCIOS' => 'Administración de Negocios',
            'ADMINISTRACION' => 'Administración',
            'INGENIERIA INDUSTRIAL' => 'Ingeniería Industrial',
            'DERECHO' => 'Derecho',
            'CONTABILIDAD' => 'Contabilidad',
            'MEDICINA' => 'Medicina',
            'QUIMICA' => 'Química',
            'SISTEMAS' => 'Sistemas',
            'SISTEMAS DE INFORMACION' => 'Sistemas',
            'POLITICA' => 'Política',
            'POLITICA PUBLICA' => 'Política',
            'INGENIERIA ELECTRONICA' => 'Electrónica',
            'INGENIERIA ELECTRICA' => 'Ingeniería Eléctrica',
            'INGENIERIA AMBIENTAL' => 'Ingeniería Ambiental',
            'INGENIERIO AMBIENTAL' => 'Ingeniería Ambiental',
            'INGENIERIA AMBIENTAL Y FORESTAL' => 'Ingeniería Ambiental',
            'INGENIERIA AMBIENTAL Y SUSTENTABLE' => 'Ingeniería Ambiental',
            'MINAS' => 'Minas',
            'MINAS Y METALURGIA' => 'Minas',
            'MINAS Y METALURGIA' => 'Minas',
            // Agrega más según tus necesidades
        ];

        foreach ($carreras as $carrera) {
            $encontrado = false;
            $carreraUpper = mb_strtoupper($carrera);

            foreach ($palabrasClave as $clave => $nombreNormalizado) {
                if (str_contains($carreraUpper, $clave)) {
                    $grupos[$nombreNormalizado][] = $carrera;
                    $encontrado = true;
                    break;
                }
            }

            if (!$encontrado) {
                // Para carreras sin palabra clave identificada
                if (preg_match('/BACHILLER(?:ATO)?(?: EN)?(?: DE)?\s*(.*)/i', $carrera, $matches)) {
                    $carreraNormalizada = trim($matches[1]);
                    if (!empty($carreraNormalizada)) {
                        $grupos[ucfirst(mb_strtolower($carreraNormalizada))][] = $carrera;
                    } else {
                        $grupos['BACHILLER (SIN ESPECIALIDAD)'][] = $carrera;
                    }
                } else {
                    $grupos[$carrera][] = $carrera; // Grupo único
                }
            }
        }

        return $grupos;
    }

    protected function normalizarTextoCarrera($texto)
    {
        $texto = mb_strtoupper($texto);
        $texto = preg_replace('/[^A-Z ]/', '', $texto); // Eliminar caracteres especiales
        $texto = preg_replace('/\b(GRADO ACADEMICO|BACHILLER(?: EN)?|TITULO PROFESIONAL EN)\b/', '', $texto);
        $texto = preg_replace('/\s+/', ' ', $texto); // Espacios múltiples
        return trim($texto);
    }


    protected function encontrarGrupoCarrera($carrera, $grupos)
    {
        $carreraNorm = $this->normalizarTextoCarrera($carrera);

        // Buscar coincidencia exacta
        foreach ($grupos as $grupo => $variantes) {
            foreach ($variantes as $variante) {
                if ($this->normalizarTextoCarrera($variante) === $carreraNorm) {
                    return $grupo;
                }
            }
        }

        // Si no hay coincidencia exacta, buscar la más parecida
        $mejorSimilitud = 0;
        $mejorGrupo = $carrera;
        foreach ($grupos as $grupo => $variantes) {
            foreach ($variantes as $variante) {
                similar_text($this->normalizarTextoCarrera($variante), $carreraNorm, $porcentaje);
                if ($porcentaje > $mejorSimilitud) {
                    $mejorSimilitud = $porcentaje;
                    $mejorGrupo = $grupo;
                }
            }
        }

        return $mejorGrupo;
    }


    public function obtenerReporteAlumnosInscritosCargoLaboralPdf($semestre = null)
    {
        $query = AlumnosInscritos::select(
            DB::raw("CONCAT(nombres, ' ', apellido_paterno, ' ', COALESCE(apellido_materno, '')) as nombre_completo"),
            'centro_laboral',
            'cargo_actual',
            'programa',
            'fecha_hora_inscripcion'
        )
            ->orderBy('apellido_paterno')
            ->orderBy('apellido_materno')
            ->orderBy('nombres');

        if ($semestre) {
            $query->where('semestre', $semestre);
        }

        $alumnos = $query->get();

        if ($alumnos->isEmpty()) {
            return response()->json(['message' => 'No se encontraron alumnos inscritos' . ($semestre ? ' para el semestre ' . $semestre : '')], 404);
        }

        $data = [
            'title' => 'Reporte de Alumnos Inscritos - Cargos Laborales' . ($semestre ? ' - Semestre ' . $semestre : ''),
            'date'  => now()->setTimezone('America/Lima')->format('d/m/Y H:i:s'),
            'alumnos' => $alumnos
        ];

        $pdf = PDF::loadView('reportes.alumnos-cargos', $data);
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);
        $pdf->set_option('isRemoteEnabled', true);

        return $pdf->download('reporte-alumnos-cargos-laborales' . ($semestre ? '-semestre-' . $semestre : '') . '.pdf');
    }

    /**
     * Obtiene estadísticas de cargos laborales agrupando nombres similares
     * 
     * @param string|null $semestre Filtro opcional por semestre (ej: '2023-1')
     * @return \Illuminate\Http\JsonResponse
     */
    public function obtenerEstadisticasCargos($semestre = null)
    {
        // Construir la consulta base
        $query = AlumnosInscritos::select('cargo_actual', 'semestre')
            ->whereNotNull('cargo_actual')
            ->where('cargo_actual', '!=', '');

        // Aplicar filtro por semestre si se especifica
        if ($semestre) {
            $query->where('semestre', $semestre);
        }

        // Obtener los cargos
        $cargos = $query->get()
            ->pluck('cargo_actual')
            ->toArray();

        // Normalizar y agrupar cargos similares
        $cargosAgrupados = [];
        $procesados = [];

        foreach ($cargos as $cargo) {
            // Saltar si ya procesamos este cargo
            if (in_array($cargo, $procesados)) {
                continue;
            }

            $cargoNormalizado = $this->normalizarCargo($cargo);
            $similares = [];

            // Buscar cargos similares
            foreach ($cargos as $otroCargo) {
                $otroCargoNormalizado = $this->normalizarCargo($otroCargo);

                // Considerar similares si la similitud es mayor al 70%
                similar_text($cargoNormalizado, $otroCargoNormalizado, $porcentaje);

                if ($porcentaje > 70) {
                    $similares[] = $otroCargo;
                    $procesados[] = $otroCargo;
                }
            }

            // Si no se encontraron similares, usar el cargo actual
            if (empty($similares)) {
                $similares = [$cargo];
                $procesados[] = $cargo;
            }

            // Contar ocurrencias únicas
            $conteo = array_count_values($similares);
            $total = array_sum($conteo);

            // Usar el cargo más común como representante del grupo
            arsort($conteo);
            $cargoRepresentativo = key($conteo);

            $cargosAgrupados[] = [
                'cargo' => $cargoRepresentativo,
                'cantidad' => $total,
                'variantes' => $conteo
            ];
        }

        // Ordenar por cantidad descendente
        usort($cargosAgrupados, function ($a, $b) {
            return $b['cantidad'] - $a['cantidad'];
        });

        // Obtener el top 10 de cargos para el gráfico
        $topCargos = array_slice($cargosAgrupados, 0, 10);

        return response()->json([
            'total_cargos' => count($cargos),
            'cargos_unicos' => count($cargosAgrupados),
            'cargos' => $topCargos,
            'todos_los_cargos' => $cargosAgrupados // Opcional: incluir todos los cargos si se necesitan
        ]);
    }

    /**
     * Normaliza un cargo para mejorar la comparación
     * 
     * @param string $cargo
     * @return string
     */
    private function normalizarCargo($cargo)
    {
        // Convertir a minúsculas y quitar acentos
        $cargo = Str::lower($cargo);
        $cargo = iconv('UTF-8', 'ASCII//TRANSLIT', $cargo);

        // Remover caracteres especiales y palabras comunes
        $cargo = preg_replace('/[^a-z0-9\s]/', ' ', $cargo);
        $palabrasComunes = ['de', 'en', 'y', 'o', 'la', 'el', 'los', 'las', 'del', 'al', 'a', 'por', 'para'];
        $palabras = array_diff(explode(' ', $cargo), $palabrasComunes);

        return implode(' ', $palabras);
    }



    /*Fin de reportes de alumnos inscritos */

    /* ==================================================================================================== 
    */

    /*Inicio de reportes  de la tabla evidencias */
    public function mostrarEvidenciaPdf($actividadId)
    {
        $actividad = Actividad::findOrFail($actividadId);

        $data = [
            'title' => 'Reporte de Evidencia',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'actividad' => $actividad
        ];
        $pdf = PDF::loadView('reportes.evidenciaPdf', $data);
        return $pdf->download('reporte-evidencia.pdf');
    }

    /*Fin del reporte de la tabla evidencias */

    /*Inicio de reportes de seguimiento */

    public function reporteCumplimientoPorSeguimiento($id_seguimiento)
    {
        $seguimiento = SeguimientoDocente::with(['docente', 'curso.programa'])
            ->where('id_seguimiento', $id_seguimiento)
            ->first();

        if (!$seguimiento) {
            return response()->json(['error' => 'Seguimiento no encontrado'], 404);
        }

        $programaCodigo = $seguimiento->curso->programa->codigo ?? null;
        $totalClases = ($programaCodigo === 'MPRLA') ? 6 : 16;
        $clasesEvaluadas = array_slice($seguimiento->clases, 0, $totalClases);

        $cumplidos = 0;
        $clasesDictadas = 0;
        $detalleClases = [];

        foreach ($clasesEvaluadas as $index => $clase) {
            $asistencia = !empty($clase['asistencia']);
            $material = !empty($clase['material_subido']);
            $grabacion = !empty($clase['clase_grabada']);
            $observaciones = !empty(trim($clase['observaciones'] ?? ''));
            $criterios = [$asistencia, $material, $grabacion, $observaciones];
            $cumplidos += count(array_filter($criterios));

            if (in_array(true, $criterios, true)) {
                $clasesDictadas++;
            }

            $detalleClases[] = [
                'numero_clase' => $index + 1,
                'asistencia' => $asistencia,
                'material_subido' => $material,
                'clase_grabada' => $grabacion,
                'observaciones' => $clase['observaciones'] ?? '',
            ];
        }

        $totalCriterios = $clasesDictadas * 4;
        $porcentajeCumplimiento = $totalCriterios > 0
            ? ($cumplidos / $totalCriterios) * 100
            : 0;

        $reporte = [
            'docente' => $seguimiento->docente->nombre . ' ' . $seguimiento->docente->apellido,
            'curso' => $seguimiento->curso->nombre,
            'ciclo' => $seguimiento->curso->ciclo,
            'programa' => $seguimiento->curso->programa->nombre ?? 'N/A',
            'porcentaje_cumplimiento' => round($porcentajeCumplimiento, 2) . '%',
            'clases_dictadas' => $clasesDictadas,
            'detalle_clases' => $detalleClases
        ];

        $data = [
            'title' => 'Reporte de cumplimiento de seguimiento docente',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'reporte' => $reporte
        ];

        //return response()->json($data);
        $pdf = PDF::loadView('reportes.cumplimientoSeguimiento', $data);
        return $pdf->download('reporte-cumplimiento-seguimiento.pdf');
    }


    public function reporteCumplimientoGeneral()
    {
        $seguimientos = SeguimientoDocente::with(['docente', 'curso.programa'])->get();

        $reporte = [];

        foreach ($seguimientos as $seguimiento) {
            $programaCodigo = $seguimiento->curso->programa->codigo ?? null;

            // Determinar cantidad de clases según el programa
            $totalClases = ($programaCodigo === 'MPRLA') ? 6 : 16;

            $clasesEvaluadas = array_slice($seguimiento->clases, 0, $totalClases);

            $clasesDictadas = 0;
            $cumplidos = 0;

            foreach ($clasesEvaluadas as $clase) {
                $tieneAlMenosUnCriterio = false;

                if (!empty($clase['asistencia'])) {
                    $cumplidos++;
                    $tieneAlMenosUnCriterio = true;
                }
                if (!empty($clase['material_subido'])) {
                    $cumplidos++;
                    $tieneAlMenosUnCriterio = true;
                }
                if (!empty($clase['clase_grabada'])) {
                    $cumplidos++;
                    $tieneAlMenosUnCriterio = true;
                }
                //considerar el cuador de observaciones
                if (!empty($clase['observaciones'])) {
                    $cumplidos++;
                    $tieneAlMenosUnCriterio = true;
                }

                if ($tieneAlMenosUnCriterio) {
                    $clasesDictadas++;
                }
            }

            // Si no hay clases dictadas, el porcentaje es 0
            $totalCriteriosPosibles = $clasesDictadas * 4;
            $porcentajeCumplimiento = $totalCriteriosPosibles > 0
                ? ($cumplidos / $totalCriteriosPosibles) * 100
                : 0;

            $reporte[] = [
                'docente' => $seguimiento->docente->nombre . ' ' . $seguimiento->docente->apellido,
                'curso' => $seguimiento->curso->nombre,
                'ciclo' => $seguimiento->curso->ciclo,
                'programa' => $seguimiento->curso->programa->nombre ?? 'N/A',
                'clases_dictadas' => $clasesDictadas,
                'porcentaje_cumplimiento' => round($porcentajeCumplimiento, 2) . '%'
            ];
        }

        // Agrupar por programa y calcular promedios Posiblemente lo quite :v
        $porPrograma = collect($reporte)->groupBy('programa');
        $promedios = [];

        foreach ($porPrograma as $programa => $items) {
            // Promedio solo de docentes que hayan dictado al menos una clase
            $promedio = collect($items)
                ->filter(fn($item) => $item['clases_dictadas'] > 0)
                ->avg(function ($item) {
                    return floatval(str_replace('%', '', $item['porcentaje_cumplimiento']));
                });

            $promedios[] = [
                'programa' => $programa,
                'promedio' => is_null($promedio) ? 'N/A' : round($promedio, 2) . '%',
            ];
        }

        $promedioGeneral = collect($reporte)
            ->filter(fn($item) => $item['clases_dictadas'] > 0)
            ->avg(function ($item) {
                return floatval(str_replace('%', '', $item['porcentaje_cumplimiento']));
            });

        $promedioGeneral = is_null($promedioGeneral) ? 'N/A' : round($promedioGeneral, 2) . '%';

        $data = [
            'title' => 'Reporte General de Cumplimiento de Seguimiento Docente Por Programa',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'reporte' => $reporte,
            'semestre' => now()->month <= 7 ? now()->year . '-1' : now()->year . '-2',
            'promedios_por_programa' => $promedios,
            'promedio_general' => $promedioGeneral
        ];

        $pdf = PDF::loadView('reportes.cumplimientoSeguimientoGeneral', $data);
        return $pdf->download('reporte-cumplimiento-seguimiento-general.pdf');
    }

    public function reporteCumplimientoGeneralPrograma($programa)
    {
        $seguimientos = SeguimientoDocente::with(['docente', 'curso.programa'])
            ->whereHas('curso.programa', function ($query) use ($programa) {
                $query->where('codigo', 'like', '%' . $programa . '%');
            })
            ->get();

        // if ($seguimientos->isEmpty()) {
        //     return response()->json(['error' => 'No se encontraron seguimientos para el programa especificado'], 404);
        // }

        $reporte = [];

        foreach ($seguimientos as $seguimiento) {
            $programaCodigo = $seguimiento->curso->programa->codigo ?? null;

            // Determinar cantidad de clases según el programa
            $totalClases = ($programaCodigo === 'MPRLA') ? 6 : 16;

            $clasesEvaluadas = array_slice($seguimiento->clases, 0, $totalClases);

            $clasesDictadas = 0;
            $cumplidos = 0;

            foreach ($clasesEvaluadas as $clase) {
                $tieneAlMenosUnCriterio = false;

                if (!empty($clase['asistencia'])) {
                    $cumplidos++;
                    $tieneAlMenosUnCriterio = true;
                }
                if (!empty($clase['material_subido'])) {
                    $cumplidos++;
                    $tieneAlMenosUnCriterio = true;
                }
                if (!empty($clase['clase_grabada'])) {
                    $cumplidos++;
                    $tieneAlMenosUnCriterio = true;
                }
                //considerar el cuador de observaciones
                if (!empty($clase['observaciones'])) {
                    $cumplidos++;
                    $tieneAlMenosUnCriterio = true;
                }

                if ($tieneAlMenosUnCriterio) {
                    $clasesDictadas++;
                }
            }

            // Si no hay clases dictadas, el porcentaje es 0
            $totalCriteriosPosibles = $clasesDictadas * 4;
            $porcentajeCumplimiento = $totalCriteriosPosibles > 0
                ? ($cumplidos / $totalCriteriosPosibles) * 100
                : 0;

            $reporte[] = [
                'docente' => $seguimiento->docente->nombre . ' ' . $seguimiento->docente->apellido,
                'curso' => $seguimiento->curso->nombre,
                'ciclo' => $seguimiento->curso->ciclo,
                'programa' => $seguimiento->curso->programa->nombre ?? 'N/A',
                'clases_dictadas' => $clasesDictadas,
                'porcentaje_cumplimiento' => round($porcentajeCumplimiento, 2) . '%',

            ];
        }

        $data = [
            'title' => 'Reporte General de Cumplimiento de Seguimiento Docente',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'reporte' => $reporte,
            'semestre' => now()->month <= 7 ? now()->year . '-1' : now()->year . '-2',
            'maestria' => $programa,
        ];

        $pdf = PDF::loadView('reportes.cumplimientoSeguimientoPrograma', $data);
        return $pdf->download('reporte-cumplimiento-seguimiento-general.pdf');
    }


    //Funciones para los reportes
    public function reporteAlumnosEgresadosProgramaSemestre($cod_maestria, $cod_sem_ult_mat)
    {

        try {
            $alumnos = AlumnoExcel::where('cod_maestria', $cod_maestria)
                ->where('cod_sem_ult_mat', $cod_sem_ult_mat)
                ->get();


            $data = [
                'title'    => 'Reporte de alumnos egresados',
                'date'     => now()->setTimezone('America/Lima')->format('d-m-Y'),
                'alumnos'  => $alumnos,
                'cantidad' => $alumnos->count(),
                'cod_maestria' => $cod_maestria,
                'cod_sem_ult_mat' => $cod_sem_ult_mat,
            ];
            $pdf = PDF::loadView('reportes.alumnosEgresados', $data);
            return $pdf->download('reporte-alumnos-egresados.pdf');
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener los alumnos.', 'error' => $e->getMessage()], 500);
        }
    }
}
