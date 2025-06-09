<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\AlumnosMat;
use Illuminate\Http\Request;
use App\Models\Asistencia;
use App\Models\Horario;

class AsistenciaController extends Controller
{
    public function index($id_horario)
    {
        $asistencias = Asistencia::where('id_horario', $id_horario)->get();
        return response()->json($asistencias);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'id_horario' => 'required|exists:horarios,id_horario', // <-- corregido aquí
            'semana' => 'required|integer|min:1|max:16',
            'asistencias' => 'required|array',
            'asistencias.*.cod_alumno' => 'required|string',
            'asistencias.*.asistio' => 'required|boolean',
            'asistencias.*.observacion' => 'nullable|string',
        ]);

        foreach ($data['asistencias'] as $registro) {
            Asistencia::updateOrCreate(
                [
                    'id_horario' => $data['id_horario'],
                    'cod_alumno' => $registro['cod_alumno'],
                    'semana' => $data['semana'],
                ],
                [
                    'asistio' => $registro['asistio'],
                    'observacion' => $registro['observacion'] ?? null,
                ]
            );
        }

        return response()->json($data, 201);
    }


    public function update(Request $request, $id_horario)
    {
        $data = $request->validate([
            'semana' => 'required|integer|min:1|max:16',
            'asistencias' => 'required|array',
            'asistencias.*.cod_alumno' => 'required|string',
            'asistencias.*.asistio' => 'required|boolean',
            'asistencias.*.observacion' => 'nullable|string',
        ]);

        foreach ($data['asistencias'] as $registro) {
            Asistencia::updateOrCreate(
                [
                    'id_horario' => $id_horario,
                    'cod_alumno' => $registro['cod_alumno'],
                    'semana' => $data['semana'],
                ],
                [
                    'asistio' => $registro['asistio'],
                    'observacion' => $registro['observacion'] ?? null,
                ]
            );
        }

        return response()->json($data, 201);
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
            $seccion = match ($curso->seccion) {
                'A' => 1,
                'B' => 2,
                'C' => 3,
                'D' => 4,
                default => 0,
            };

            // 3. Obtener alumnos matriculados en el curso
            $alumnos = AlumnosMat::where('des_asignatura', $curso->nombre)
                ->where('cod_seccion', $seccion)
                ->where('num_ciclo_ano_asig', $curso->ciclo)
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
}
