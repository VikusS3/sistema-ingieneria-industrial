<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\RegistroHorario;
use Carbon\Carbon;
use Illuminate\Http\Request;

class RegistroHorarioController extends Controller
{
    public function index()
    {
        try {
            $fechaActual = Carbon::now();
            $anioActual = $fechaActual->year;
            $mesActual = $fechaActual->month;

            $codigoSemestre = $anioActual . ($mesActual <= 7 ? '-1' : '-2');

            $registro_horarios = RegistroHorario::query()
                ->selectRaw("
                registro_horarios.id_horario,
                MIN(registro_horarios.hora_entrada) as hora_entrada,
                MAX(registro_horarios.hora_salida) as hora_salida,
                DATE(MIN(registro_horarios.fecha_registro)) as fecha_inicio,
                DATE(MAX(registro_horarios.fecha_registro)) as fecha_fin,
                registro_horarios.semana,
                GROUP_CONCAT(DISTINCT registro_horarios.justificacion SEPARATOR '; ') as justificaciones,
                docentes.nombre as docente,
                cursos.nombre as curso,
                semestres.nombre as semestre
            ")
                ->join('horarios', 'registro_horarios.id_horario', '=', 'horarios.id_horario')
                ->join('docentes', 'horarios.id_docente', '=', 'docentes.id_docente')
                ->join('cursos', 'horarios.id_curso', '=', 'cursos.id_curso')
                ->join('semestres', 'horarios.id_semestre', '=', 'semestres.id_semestre')
                ->where('semestres.nombre', $codigoSemestre) // <-- filtro por semestre
                ->groupBy(
                    'registro_horarios.id_horario',
                    'registro_horarios.semana',
                    'docentes.nombre',
                    'cursos.nombre',
                    'semestres.nombre'
                )
                ->orderBy('registro_horarios.updated_at', 'desc')
                ->get()
                ->map(function ($registro) {
                    $registro->fecha_exacta_inicio = (new \DateTime())->setISODate(date('Y'), $registro->semana)->format('Y-m-d');
                    return $registro;
                });

            if ($registro_horarios->isEmpty()) {
                return response()->json(['message' => 'No se encontraron registros de horarios'], 404);
            }

            return response()->json($registro_horarios);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Error al obtener los registros de horarios',
                'details' => $e->getMessage()
            ], 500);
        }
    }

    public function show(string $id_horario, string $semana)
    {
        try {
            $registro_horario = RegistroHorario::query()
                ->selectRaw('registro_horarios.id_horario, DATE(registro_horarios.fecha_registro) as fecha, registro_horarios.semana')
                ->selectRaw('MIN(registro_horarios.hora_entrada) as hora_entrada')
                ->selectRaw('MAX(registro_horarios.hora_salida) as hora_salida')
                ->selectRaw('GROUP_CONCAT(DISTINCT registro_horarios.justificacion SEPARATOR "; ") as justificacion')
                ->addSelect([
                    'docentes.nombre as docente',
                    'cursos.nombre as curso',
                    'semestres.nombre as semestre'
                ])
                ->join('horarios', 'registro_horarios.id_horario', '=', 'horarios.id_horario')
                ->join('docentes', 'horarios.id_docente', '=', 'docentes.id_docente')
                ->join('cursos', 'horarios.id_curso', '=', 'cursos.id_curso')
                ->join('semestres', 'horarios.id_semestre', '=', 'semestres.id_semestre')
                ->where('registro_horarios.id_horario', $id_horario)
                ->where('registro_horarios.semana', $semana)
                ->groupBy('registro_horarios.id_horario', 'registro_horarios.semana', 'docentes.nombre', 'cursos.nombre', 'semestres.nombre', 'fecha')
                ->first();

            if ($registro_horario) {
                $registro_horario->fecha_exacta_inicio = (new \DateTime())->setISODate(date('Y'), $registro_horario->semana)->format('Y-m-d');
            }

            if (!$registro_horario) {
                return response()->json(['message' => 'No se encontró el registro de horario especificado'], 404);
            }

            return response()->json($registro_horario);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Error al obtener el registro de horario',
                'details' => $e->getMessage()
            ], 500);
        }
    }

    public function updateJustificacionPorIdYSemana(Request $request, string $id_horario, string $semana)
    {
        try {
            $validatedData = $request->validate([
                'justificacion' => 'required|string|max:255',
            ]);

            $registros = RegistroHorario::where('id_horario', $id_horario)
                ->where('semana', $semana)
                ->get();

            if ($registros->isEmpty()) {
                return response()->json(['message' => 'No se encontraron registros para el horario y la semana especificados'], 404);
            }

            foreach ($registros as $registro) {
                $registro->justificacion = $validatedData['justificacion'];
                $registro->save();
            }

            return response()->json([
                'message' => 'Justificación actualizada correctamente para los registros seleccionados',
                'registros' => $registros
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Error al actualizar la justificación',
                'details' => $e->getMessage()
            ], 500);
        }
    }


    //funcion para obtener cuantos registros el campo justificacion esta vacio y cuantos no
    public function getJustificaciones()
    {
        try {
            // Agrupar por id_horario y contar registros con y sin justificación
            $registros_con_justificacion = RegistroHorario::whereNotNull('justificacion')
                ->distinct('id_horario') // Agrupar por id_horario
                ->count('id_horario');

            $registros_sin_justificacion = RegistroHorario::whereNull('justificacion')
                ->distinct('id_horario') // Agrupar por id_horario
                ->count('id_horario');

            $total_horarios = RegistroHorario::distinct('id_horario')
                ->count('id_horario'); // Total de horarios únicos

            return response()->json([
                'total_horarios' => $total_horarios,
                'horarios_con_justificacion' => $registros_con_justificacion,
                'horarios_sin_justificacion' => $registros_sin_justificacion,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Error al obtener las estadísticas de justificaciones',
                'details' => $e->getMessage()
            ], 500);
        }
    }

    public function obtenerMarcacionesCompletas($idCurso)
    {
        try {
            // Obtener los registros de horario relacionados con el curso
            $registro_horarios = RegistroHorario::query()
                ->selectRaw("
                    registro_horarios.id_horario,
                    MIN(registro_horarios.hora_entrada) as hora_entrada,
                    MAX(registro_horarios.hora_salida) as hora_salida,
                    registro_horarios.semana,
                    GROUP_CONCAT(DISTINCT registro_horarios.justificacion SEPARATOR '; ') as justificaciones,
                    cursos.nombre as curso,
                    docentes.nombre as docente,
                    semestres.nombre as semestre,
                    horarios.dia,
                    horarios.hora_inicio as clase_inicio,
                    horarios.hora_fin as clase_fin
                ")
                ->join('horarios', 'registro_horarios.id_horario', '=', 'horarios.id_horario')
                ->join('docentes', 'horarios.id_docente', '=', 'docentes.id_docente')
                ->join('cursos', 'horarios.id_curso', '=', 'cursos.id_curso')
                ->join('semestres', 'horarios.id_semestre', '=', 'semestres.id_semestre')
                ->where('cursos.id_curso', $idCurso)
                ->groupBy(
                    'registro_horarios.id_horario',
                    'registro_horarios.semana',
                    'cursos.nombre',
                    'docentes.nombre',
                    'semestres.nombre',
                    'horarios.dia',
                    'horarios.hora_inicio',
                    'horarios.hora_fin'
                )
                ->orderBy('registro_horarios.updated_at', 'desc')
                ->get()
                ->map(function ($registro) {
                    // Calcular la fecha de inicio de semana (lunes)
                    $fechaInicioSemana = (new \DateTime())->setISODate(date('Y'), $registro->semana);

                    // Calcular número del día
                    $numeroDia = $this->obtenerNumeroDia($registro->dia);

                    // Calcular la fecha exacta de clase
                    $registro->fecha_exacta_inicio = $fechaInicioSemana->format('Y-m-d');
                    $registro->fecha_clase = $fechaInicioSemana->modify("+$numeroDia days")->format('Y-m-d');

                    return $registro;
                });

            if ($registro_horarios->isEmpty()) {
                return response()->json(['message' => 'No se encontraron registros de horarios para este curso'], 404);
            }

            return response()->json($registro_horarios);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Error al obtener los registros de horarios',
                'details' => $e->getMessage()
            ], 500);
        }
    }

    public function obtenerUltimaMarcacion($idCurso)
    {
        try {
            $ultimaMarcacion = RegistroHorario::query()
                ->join('horarios', 'registro_horarios.id_horario', '=', 'horarios.id_horario')
                ->join('docentes', 'horarios.id_docente', '=', 'docentes.id_docente')
                ->join('cursos', 'horarios.id_curso', '=', 'cursos.id_curso')
                ->where('cursos.id_curso', $idCurso)
                ->orderByDesc('registro_horarios.hora_entrada') // o 'updated_at' si prefieres
                ->select(
                    'registro_horarios.hora_entrada',
                    'registro_horarios.hora_salida',
                    'registro_horarios.fecha_registro',
                    'registro_horarios.semana',
                    'registro_horarios.justificacion',
                    'cursos.nombre as curso',
                    'docentes.nombre as docente'
                )
                ->first();

            if (!$ultimaMarcacion) {
                return response()->json(['message' => 'No se encontró ninguna marcación para este curso'], 404);
            }

            return response()->json($ultimaMarcacion);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Error al obtener la última marcación',
                'details' => $e->getMessage()
            ], 500);
        }
    }



    private function obtenerNumeroDia($dia)
    {
        $dias = [
            'lunes' => 0,
            'martes' => 1,
            'miércoles' => 2,
            'miercoles' => 2, // por si viene sin tilde
            'jueves' => 3,
            'viernes' => 4,
            'sábado' => 5,
            'sabado' => 5,
            'domingo' => 6
        ];

        return $dias[strtolower($dia)] ?? 0;
    }
}
