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

            return response()->json(['message' => 'Error al obtener los datos del docente'], 500);
        }
    }
}
