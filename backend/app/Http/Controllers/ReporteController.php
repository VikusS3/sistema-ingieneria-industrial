<?php

namespace App\Http\Controllers;

use App\Models\Actividad;
use App\Models\AlumnosInscritos;
use App\Models\Curso;
use App\Models\Delegado;
use App\Models\Docente;
use App\Models\Eventos;
use App\Models\Programa;
use App\Models\Silabus;
use App\Models\Sustentaciones;
use App\Models\MesaDeAyuda;
use App\Models\Pregunta;
use App\Models\Vacante;
use App\Models\SeguimientoDocente;
use Barryvdh\DomPDF\Facade\Pdf as PDF;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ReporteController extends Controller
{

    /*Reportes para obtener los docentes */

    public function obtenerReporteDocentes()
    {
        $reporte = Docente::all();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes'], 404);
        }
        return response()->json($reporte);
    }

    public function obtenerReporteDocentesPdf()
    {
        $data = [
            'title' => 'Reporte de docentes',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'docentes' => Docente::all()
        ];

        $pdf = PDF::loadView('reportes.docentes', $data);

        return $pdf->download('reporte-docentes.pdf');
    }


    public function obtenerDocentesActivos()
    {
        $reporte = Docente::where('estado', false)->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes activos'], 404);
        }

        return response()->json($reporte);
    }

    public function obtenerDocentesInactivos()
    {
        $reporte = Docente::where('estado', true)->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes inactivos'], 404);
        }

        return response()->json($reporte);
    }

    public function obtenerDocentesPorGrado($grado)
    {
        $reporte = Docente::where('grado_academico', $grado)->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes con el grado indicado'], 404);
        }

        $data = [
            'title' => 'Reporte de docentes por grado',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'grado' => $grado,
            'docentes' => $reporte
        ];

        $pdf = PDF::loadView('reportes.docentesGrado', $data);

        return $pdf->download("reporte-docentes-{$grado}.pdf");
    }

    public function obtenerDocentesPorContratoPdf($contrato)
    {
        $reporte = Docente::where('contrato', $contrato)->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes con el contrato indicado'], 404);
        }

        $data = [
            'title' => 'Reporte de docentes por contrato',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'contrato' => $contrato,
            'docentes' => $reporte
        ];

        $pdf = PDF::loadView('reportes.docentesContrato', $data);

        return $pdf->download("reporte-docentes-{$contrato}.pdf");
    }

    public function obtenerHorarioPorDocentePdf($idDocente)
    {
        $docente = Docente::with(['horarios.curso', 'horarios.aula'])
            ->where('id_docente', $idDocente)
            ->first(); // Usa first para obtener un solo docente.

        if (!$docente) {
            return response()->json(['message' => 'Docente no encontrado'], 404);
        }

        $data = [
            'docente' => $docente
        ];

        $pdf = PDF::loadView('reportes.horarioDocente', $data);
        return $pdf->download("horario-docente-{$docente->nombre}-{$docente->apellido}.pdf");
    }


    public function obtenerAsistenciasPorDocentePdf($idDocente)
    {
        // Obtener al docente con los horarios y registros mínimos requeridos
        try {
            $docente = Docente::with([
                'horarios' => function ($query) {
                    $query->select('id_horario', 'id_docente', 'id_curso', 'id_aula', 'dia', 'hora_inicio', 'hora_fin', 'modalidad')
                        ->with([
                            'curso:id_curso,nombre,ciclo,seccion',
                            'aula:id_aula,nombre',
                            'registroHorario' => function ($query) {
                                $query->select('id_registro', 'id_horario', 'estado', 'hora_entrada', 'hora_salida', 'fecha_registro');
                            }
                        ]);
                }
            ])
                ->select('id_docente', 'nombre', 'apellido')
                ->where('id_docente', $idDocente)
                ->first();

            if (!$docente) {
                return response()->json(['message' => 'Docente no encontrado'], 404);
            }

            // Preparar datos de asistencia
            $asistencias = $docente->horarios->map(function ($horario) {
                // Filtrar los dos últimos registros
                $registros = $horario->registroHorario
                    ->sortByDesc('fecha_registro') // Ordenar por fecha más reciente
                    ->take(2) // Tomar los dos más recientes
                    ->map(function ($registro) {
                        return [
                            'fecha_registro' => $registro->fecha_registro,
                            'dia_semana'     => \Carbon\Carbon::parse($registro->fecha_registro)->locale('es')->dayName,
                            'hora_entrada'   => $registro->hora_entrada,
                            'hora_salida'    => $registro->hora_salida,
                            'estado'         => $registro->estado,
                        ];
                    });

                // Determinar si asistió
                $asistio = $registros->contains(function ($registro) {
                    return !empty($registro['hora_entrada']) && $registro['estado'] === 'en_curso';
                });

                return [
                    'curso'       => "{$horario->curso->nombre} (Ciclo {$horario->curso->ciclo}, {$horario->curso->seccion})",
                    'aula'        => $horario->aula->nombre,
                    'dia'         => $horario->dia,
                    'hora_inicio' => $horario->hora_inicio,
                    'hora_fin'    => $horario->hora_fin,
                    'modalidad'   => $horario->modalidad,
                    'asistio'     => $asistio ? 'Sí' : 'No',
                    'registros'   => $registros,
                ];
            });

            // Datos para el reporte
            $data = [
                'docente' => [
                    'nombre'   => $docente->nombre,
                    'apellido' => $docente->apellido,
                ],
                'asistencias' => $asistencias,
                'title'       => 'Reporte de Asistencias por Docente',
                'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            ];

            // Retornar datos como JSON
            //return response()->json($data);

            $pdf = PDF::loadView('reportes.asistenciasDocente', $data);
            return $pdf->download("reporte-asistencias-docente-{$docente->nombre}-{$docente->apellido}.pdf");
        } catch (\Exception $e) {
            Log::error($e->getMessage());
            return response()->json(['message' => 'Error al obtener los datos del docente'], 500);
        }
    }


    /*Fin de los reportes que involucran a los docentes */

    /* ==================================================================================================== */

    /*Reportes para Sustentaciones */
    public function obtenerReporteSustentaciones()
    {
        $reporte = Sustentaciones::with('jurado_presidente', 'jurado_examinador_1', 'jurado_examinador_2', 'asesor')->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron sustentaciones'], 404);
        }
        return response()->json($reporte);
    }

    public function obtenerReporteSustentacionesPdf()
    {
        $sustentaciones = Sustentaciones::all();
        foreach ($sustentaciones as $sustentacion) {
            $sustentacion->jurado_presidente = $sustentacion->jurado_presidente()->first();
            $sustentacion->jurado_examinador_1 = $sustentacion->jurado_examinador_1()->first();
            $sustentacion->jurado_examinador_2 = $sustentacion->jurado_examinador_2()->first();
            $sustentacion->asesor = $sustentacion->asesor()->first();
        }

        $data = [
            'title' => 'Reporte de sustentaciones',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'sustentaciones' => $sustentaciones
        ];

        $pdf = PDF::loadView('reportes.sustentaciones', $data);
        // $pdf->setPaper('A4', 'landscape');  // Puede usar 'portrait' si prefieres vertical
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);

        return $pdf->download('reporte-sustentaciones.pdf');
    }

    public function obtenerSustentacionesPendientesPdf()
    {
        $reporte = Sustentaciones::where('estado', 'Pendiente')->get();
        // if ($reporte->isEmpty()) {
        //     return response()->json(['message' => 'No se encontraron sustentaciones aprobadas'], 404);
        // }

        foreach ($reporte as $sustentacion) {
            $sustentacion->jurado_presidente = $sustentacion->jurado_presidente()->first();
            $sustentacion->jurado_examinador_1 = $sustentacion->jurado_examinador_1()->first();
            $sustentacion->jurado_examinador_2 = $sustentacion->jurado_examinador_2()->first();
            $sustentacion->asesor = $sustentacion->asesor()->first();
        }

        $data = [
            'title' => 'Reporte de sustentaciones pendientes',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'sustentaciones' => $reporte
        ];

        $pdf = PDF::loadView('reportes.sustentaciones', $data);

        return $pdf->download('reporte-sustentaciones-pendientes.pdf');
    }

    public function obtenerSustentacionesFinalizadasPdf()
    {
        $reporte = Sustentaciones::where('estado', 'Finalizado')->get();
        // if ($reporte->isEmpty()) {
        //     return response()->json(['message' => 'No se encontraron sustentaciones finalizadas'], 404);
        // }

        foreach ($reporte as $sustentacion) {
            $sustentacion->jurado_presidente = $sustentacion->jurado_presidente()->first();
            $sustentacion->jurado_examinador_1 = $sustentacion->jurado_examinador_1()->first();
            $sustentacion->jurado_examinador_2 = $sustentacion->jurado_examinador_2()->first();
            $sustentacion->asesor = $sustentacion->asesor()->first();
        }

        $data = [
            'title' => 'Reporte de sustentaciones finalizadas',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'sustentaciones' => $reporte
        ];

        $pdf = PDF::loadView('reportes.sustentaciones', $data);

        return $pdf->download('reporte-sustentaciones-finalizadas.pdf');
    }

    /*Fin de los reportes que involucran a las sustentaciones */

    /* ==================================================================================================== */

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
        $silabus = Silabus::where('entregado', 0)->get();
        //recorrer los silabus para obtener los datos de las relaciones
        foreach ($silabus as $silabu) {
            $silabu->docente = $silabu->docente()->first();
            $silabu->programa = $silabu->programa()->first();
            $silabu->curso = $silabu->curso()->first();
            $silabu->semestre = $silabu->semestre()->first();
        }

        $data = [
            'title' => 'Reporte de silabus no entregados',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'silabus' => $silabus
        ];

        $pdf = PDF::loadView('reportes.silabus', $data);
        // $pdf->setPaper('A4', 'landscape');  // Puede usar 'portrait' si prefieres vertical
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);
        $pdf->set_option('isRemoteEnabled', true);
        return $pdf->download('reporte-silabus-no-entregados.pdf');
    }

    public function obtenerReporteSilabusEntregadosPdf()
    {
        $silabus = Silabus::where('entregado', 1)->get();
        //recorrer los silabus para obtener los datos de las relaciones
        foreach ($silabus as $silabu) {
            $silabu->docente = $silabu->docente()->first();
            $silabu->programa = $silabu->programa()->first();
            $silabu->curso = $silabu->curso()->first();
            $silabu->semestre = $silabu->semestre()->first();
        }

        $data = [
            'title' => 'Reporte de silabus entregados',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'silabus' => $silabus
        ];

        $pdf = PDF::loadView('reportes.silabus', $data);
        // $pdf->setPaper('A4', 'landscape');  // Puede usar 'portrait' si prefieres vertical
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);
        $pdf->set_option('isRemoteEnabled', true);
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
        $silabus = Silabus::where('entregado', 1)
            ->where('id_programa', $programa->id_programa) // Ahora usamos el ID del programa
            ->get();

        // Recorrer los silabus para obtener los datos de las relaciones
        foreach ($silabus as $silabu) {
            $silabu->docente = $silabu->docente()->first();
            $silabu->programa = $silabu->programa()->first();
            $silabu->curso = $silabu->curso()->first();
            $silabu->semestre = $silabu->semestre()->first();
        }

        // Preparar los datos para el reporte
        $data = [
            'title' => "Reporte de silabus entregados para el programa {$programa->nombre}",
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'silabus' => $silabus,
            'nombrePrograma' => $programa->nombre,
        ];

        // Generar el PDF
        $pdf = PDF::loadView('reportes.silabusPrograma', $data);
        // $pdf->setPaper('A4', 'landscape');  // Puede usar 'portrait' si prefieres vertical
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);
        $pdf->set_option('isRemoteEnabled', true);

        return $pdf->download("reporte-silabus-entregados-{$programa->nombre}.pdf");
    }


    /*Fin de los reportes que involucran a los silabus */

    /* ==================================================================================================== */

    /*Reportes para los delegados */
    public function obtenerReporteDelegados()
    {
        $reporte = Delegado::all();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron delegados'], 404);
        }
        return response()->json($reporte);
    }

    public function obtenerReporteDelegadosActivosPdf()
    {
        $delegados = Delegado::where('estado', 'activo')->get();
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
        $delegados = Delegado::where('semestre', $semestre)->get();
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
        $reporte = Curso::with('programa', 'delegado')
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
        $alumnos = AlumnosInscritos::all();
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
            ->orderBy('semestre')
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


    /* ==================================================================================================== 
    */

    public function obtenerAlumnosInscritosPdfPorSemestre($semestre)
    {
        $alumnos = AlumnosInscritos::where('semestre', $semestre)->get();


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

    /*Fin de reportes de evaluacon docente y mesa de partes */

    /* ==================================================================================================== */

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


    /*Inicio de los reportes de seguimeinto docente */
    public function reporteCumplimientoPorSeguimiento($id_seguimiento)
    {
        $seguimiento = SeguimientoDocente::with(['docente', 'curso'])
            ->where('id_seguimiento', $id_seguimiento)
            ->first();

        if (!$seguimiento) {
            return response()->json(['error' => 'Seguimiento no encontrado'], 404);
        }

        $totalClases = 16;
        $totalCriterios = $totalClases * 3; // 3 criterios por clase
        $cumplidos = 0;

        foreach ($seguimiento->clases as $clase) {
            if ($clase['asistencia']) $cumplidos++;
            if ($clase['material_subido']) $cumplidos++;
            if ($clase['clase_grabada']) $cumplidos++;
        }

        $porcentajeCumplimiento = ($cumplidos / $totalCriterios) * 100;

        $reporte = [
            'docente' => $seguimiento->docente->nombre . ' ' . $seguimiento->docente->apellido,
            'curso' => $seguimiento->curso->nombre,
            'ciclo' => $seguimiento->curso->ciclo,
            'programa' => $seguimiento->curso->programa->nombre ?? 'N/A',
            'porcentaje_cumplimiento' => round($porcentajeCumplimiento, 2) . '%'
        ];

        //return response()->json($reporte);
        $data = [
            'title' => 'Reporte de cumplimiento de seguimiento docente',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'reporte' => $reporte
        ];

        $pdf = PDF::loadView('reportes.cumplimientoSeguimiento', $data);
        return $pdf->download('reporte-cumplimiento-seguimiento.pdf');
    }
}
