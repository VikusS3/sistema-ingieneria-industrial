<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\AlumnosMat;
use Illuminate\Http\Request;
use App\Models\Asistencia;
use App\Models\Horario;
use Barryvdh\DomPDF\Facade\Pdf as PDF;

class AsistenciaController extends Controller
{
    public function index($id_horario)
    {
        $asistencias = Asistencia::where('id_horario', $id_horario)->get();
        return response()->json($asistencias);
    }

    public function guardarAsistencias(Request $request, $id_horario = null)
    {
        $data = $request->validate([
            'id_horario' => $id_horario ? 'nullable' : 'required|exists:horarios,id_horario',
            'semana' => 'required|integer|min:1|max:16',
            'asistencias' => 'required|array',
            'asistencias.*.cod_alumno' => 'required|string',
            'asistencias.*.asistio' => 'required|boolean',
            'asistencias.*.observacion' => 'nullable|string',
        ]);

        $horarioId = $id_horario ?? $data['id_horario'];

        foreach ($data['asistencias'] as $registro) {
            Asistencia::updateOrCreate(
                [
                    'id_horario' => $horarioId,
                    'cod_alumno' => $registro['cod_alumno'],
                    'semana' => $data['semana'],
                ],
                [
                    'asistio' => $registro['asistio'],
                    'observacion' => $registro['observacion'] ?? null,
                ]
            );
        }

        return response()->json(['message' => 'Asistencias guardadas correctamente'], 201);
    }

    public function getAlumnosAndAsistenciasByHorario($id_horario)
    {
        try {
            // 1. Cargar el horario y curso asociado
            $horario = Horario::with('curso')->findOrFail($id_horario);
            $curso = $horario->curso;

            if (!$curso) {
                return response()->json(['error' => 'Curso no encontrado para este horario'], 404);
            }

            // 2. Determinar la sección numérica
            $seccion = match (mb_strtoupper($curso->seccion)) {
                'A' => 1,
                'B' => 2,
                'C' => 3,
                'D' => 4,
                default => 0,
            };

            // 3. Obtener alumnos matriculados en el curso
            $alumnos = AlumnosMat::where('cod_seccion', $seccion)
                ->where('num_ciclo_ano_asig', $curso->ciclo)
                ->whereRaw("UPPER(des_asignatura) LIKE UPPER(?)", ['%' . $curso->nombre . '%'])
                ->get();

            // 4. Obtener todas las asistencias del horario
            $asistencias = Asistencia::where('id_horario', $id_horario)->get();

            // Agrupar asistencias por código de alumno y semana
            $asistenciasAgrupadas = [];
            foreach ($asistencias as $asis) {
                $asistenciasAgrupadas[$asis->cod_alumno][$asis->semana] = [
                    'asistio' => $asis->asistio,
                    'observacion' => $asis->observacion,
                ];
            }

            // 5. Mapear alumnos con sus asistencias por semana
            $alumnosConAsistencias = $alumnos->map(function ($alumno) use ($asistenciasAgrupadas) {
                $asistenciasPorSemana = [];

                for ($semana = 1; $semana <= 16; $semana++) {
                    $asistencia = $asistenciasAgrupadas[$alumno->cod_alumno][$semana] ?? null;

                    $asistenciasPorSemana[] = [
                        'semana' => $semana,
                        'asistio' => $asistencia['asistio'] ?? null,
                        'observacion' => $asistencia['observacion'] ?? null,
                    ];
                }

                return [
                    'cod_alumno' => $alumno->cod_alumno,
                    'nombre_completo' => "{$alumno->ape_paterno} {$alumno->ape_materno}, {$alumno->nom_alumno}",
                    'ape_paterno' => $alumno->ape_paterno,
                    'ape_materno' => $alumno->ape_materno,
                    'nom_alumno' => $alumno->nom_alumno,
                    'asistencias' => $asistenciasPorSemana,
                ];
            });

            return response()->json([
                'curso'     => $curso->nombre,
                'ciclo'     => $curso->ciclo,
                'seccion'   => $curso->seccion,
                'alumnos'   => $alumnosConAsistencias,
                'id_horario' => $id_horario
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json(['error' => 'Horario no encontrado.', 'details' => $e->getMessage()], 404);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Error al obtener los alumnos y sus asistencias.',
                'details' => $e->getMessage(),
                'trace' => $e->getTraceAsString() // Comenta esto en producción
            ], 500);
        }
    }

    /*Funciones para los reportes */
    public function asistenciaConNombres($id_horario)
    {
        $horario = Horario::with('curso', 'docente')->findOrFail($id_horario);

        $asistencias = Asistencia::with('alumno')
            ->where('id_horario', $id_horario)
            ->get()
            ->groupBy('cod_alumno');

        $resumen = [];

        foreach ($asistencias as $cod_alumno => $registros) {
            $alumno = $registros->first()->alumno;
            $total = $registros->count();
            $asistio = $registros->where('asistio', true)->count();

            $resumen[] = [
                'cod_alumno' => $cod_alumno,
                'nombre' => $alumno ? "{$alumno->ape_paterno} {$alumno->ape_materno}, {$alumno->nom_alumno}" : 'No encontrado',
                'asistencias' => $asistio,
                'total_sesiones' => $total,
                'porcentaje' => $total > 0 ? round(($asistio / $total) * 100, 2) : 0,
            ];
        }

        //return response()->json($resumen);
        $pdf = PDF::loadView('reportes.asistencia', [
            'resumen' => $resumen,
            'curso' => $horario->curso->nombre,
            'docente' => $horario->docente->apellido . ', ' . $horario->docente->nombre,
        ]);

        return $pdf->download('reporte-asistencia.pdf');
    }

    public function asistenciaPorSemanaConNombres($id_horario, $semana)
    {
        $horario = Horario::with('curso', 'docente')->findOrFail($id_horario);

        $asistencias = Asistencia::with('alumno')
            ->where('id_horario', $id_horario)
            ->where('semana', $semana)
            ->get();

        $reporte = $asistencias->map(function ($registro) {
            $alumno = $registro->alumno;
            return [
                'cod_alumno' => $registro->cod_alumno,
                'nombre' => $alumno ? "{$alumno->ape_paterno} {$alumno->ape_materno}, {$alumno->nom_alumno}" : 'No encontrado',
                'asistio' => $registro->asistio,
                'observacion' => $registro->observacion,
            ];
        });

        $pdf = PDF::loadView('reportes.asistencia-semana', [
            'reporte' => $reporte,
            'curso' => $horario->curso->nombre,
            'docente' => $horario->docente->apellido . ', ' . $horario->docente->nombre,
        ]);

        return $pdf->download('reporte-asistencia-semana.pdf');
    }
}
