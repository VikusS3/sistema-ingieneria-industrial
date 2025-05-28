<?php

namespace App\Http\Controllers;

use App\Models\Docente;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf as PDF;

class DocenteReporteController extends Controller
{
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
            'docentes' => Docente::orderBy('nombre', 'asc')->get()
        ];

        $pdf = PDF::loadView('reportes.docentes', $data);

        return $pdf->download('reporte-docentes.pdf');
    }


    public function obtenerDocentesActivos()
    {
        $reporte = Docente::where('estado', false)->orderBy('nombre', 'asc')->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes activos'], 404);
        }

        return response()->json($reporte);
    }

    public function obtenerDocentesInactivos()
    {
        $reporte = Docente::where('estado', true)->orderBy('nombre', 'asc')->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes inactivos'], 404);
        }

        return response()->json($reporte);
    }

    public function obtenerDocentesPorGrado($grado)
    {
        $reporte = Docente::where('grado_academico', $grado)->orderBy('nombre', 'asc')->get();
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
        $reporte = Docente::where('contrato', $contrato)->orderBy('nombre', 'asc')->get();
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
        try {
            // Obtener al docente con sus horarios, cursos, aulas y registros de horario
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

            // Preparar los registros de asistencia fusionando hora_entrada y hora_salida por fecha
            $asistencias = $docente->horarios->map(function ($horario) {
                $registrosAgrupados = $horario->registroHorario
                    ->sortBy('fecha_registro')
                    ->groupBy(function ($registro) {
                        return \Carbon\Carbon::parse($registro->fecha_registro)->toDateString();
                    })
                    ->map(function ($registrosEnFecha) {
                        $entrada = $registrosEnFecha->firstWhere('estado', 'en_curso');
                        $salida  = $registrosEnFecha->firstWhere('estado', 'finalizado');

                        return [
                            'fecha_registro' => optional($entrada ?: $salida)->fecha_registro,
                            'dia_semana'     => ucfirst(\Carbon\Carbon::parse(optional($entrada ?: $salida)->fecha_registro)->locale('es')->dayName),
                            'hora_entrada'   => optional($entrada)->hora_entrada,
                            'hora_salida'    => optional($salida)->hora_salida,
                            'estado'         => optional($salida)->estado ?? optional($entrada)->estado ?? 'sin_estado',
                        ];
                    })->values();

                return [
                    'curso'       => optional($horario->curso)->nombre
                        ? "{$horario->curso->nombre} (Ciclo {$horario->curso->ciclo}, {$horario->curso->seccion})"
                        : 'Sin curso',
                    'aula'        => optional($horario->aula)->nombre ?? 'Sin aula',
                    'dia'         => $horario->dia,
                    'hora_inicio' => $horario->hora_inicio,
                    'hora_fin'    => $horario->hora_fin,
                    'modalidad'   => $horario->modalidad,
                    'asistio'     => $registrosAgrupados->isNotEmpty() ? 'Sí' : 'No',
                    'registros'   => $registrosAgrupados,
                ];
            });

            $data = [
                'docente' => [
                    'nombre'   => $docente->nombre,
                    'apellido' => $docente->apellido,
                ],
                'asistencias' => $asistencias,
                'title'       => 'Reporte de Asistencias por Docente',
                'date'        => now()->setTimezone('America/Lima')->format('d-m-Y'),
            ];

            // Puedes retornar el JSON mientras pruebas
            //return response()->json($data);

            // Cuando esté listo el diseño PDF, descomenta esto:
            $pdf = PDF::loadView('reportes.asistenciasDocente', $data);
            return $pdf->download("reporte-asistencias-docente-{$docente->nombre}-{$docente->apellido}.pdf");
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error al obtener los datos del docente',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
