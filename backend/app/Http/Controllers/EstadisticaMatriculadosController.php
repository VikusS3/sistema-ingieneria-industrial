<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\AlumnosMatriculados;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class EstadisticaMatriculadosController extends Controller
{
    /*
        Estadisticas de matriculados
    */

    public function totalMatriculados()
    {
        $total = AlumnosMatriculados::count();
        return response()->json(['total_matriculados' => $total]);
    }

    public function totalPorPrograma()
    {
        $data = AlumnosMatriculados::select('programa', DB::raw('count(*) as total'))
            ->groupBy('programa')
            ->orderByDesc('total')
            ->get()
            ->map(function ($item) {
                $item->programa = preg_replace('/[^A-Z]/', '', $item->programa);
                return $item;
            });

        return response()->json($data);
    }

    public function totalPorSemestre()
    {
        $data = AlumnosMatriculados::select('semestre', DB::raw('count(*) as total'))
            ->groupBy('semestre')
            ->orderBy('semestre')
            ->get();


        return response()->json($data);
    }

    public function cursosPorAlumno()
    {
        $alumnos = AlumnosMatriculados::all()->map(function ($alumno) {
            $cursos = collect([$alumno->course1, $alumno->course2, $alumno->course3, $alumno->course4])
                ->filter()
                ->count();

            return [
                'codigo_sm' => $alumno->codigo_sm,
                'alumno' => $alumno->alumno,
                'dni' => $alumno->dni,
                'programa' => $alumno->programa,
                'semestre' => $alumno->semestre,
                'cursos_matriculados' => $cursos
            ];
        });

        return response()->json(['cursos_por_alumno' => $alumnos]);
    }

    public function distribucionCursosMatriculados()
    {
        $data = AlumnosMatriculados::all()->map(function ($alumno) {
            return collect([$alumno->course1, $alumno->course2, $alumno->course3, $alumno->course4])
                ->filter()
                ->count();
        })->countBy();

        return response()->json(['distribucion_cursos' => $data]);
    }

    /*
        Estadisticas de matriculados por semestre
    */

    public function totalMatriculadosSemestre($semestre)
    {
        $total = AlumnosMatriculados::where('semestre', $semestre)->count();
        return response()->json(['total_matriculados' => $total]);
    }
    public function totalPorProgramaSemestre($semestre)
    {
        $data = AlumnosMatriculados::where('semestre', $semestre)
            ->select('programa', DB::raw('count(*) as total'))
            ->groupBy('programa')
            ->orderByDesc('total')
            ->get()
            ->map(function ($item) {
                $item->programa = preg_replace('/[^A-Z]/', '', $item->programa);
                return $item;
            });

        return response()->json($data);
    }


    public function solicitudesRecientes($semestre)
    {
        $registros = AlumnosMatriculados::where('semestre', $semestre)
            ->whereNotNull('fecha_solicitud')
            ->orderBy('fecha_solicitud', 'desc')
            ->get(['fecha_solicitud']);

        $agrupados = $registros->map(function ($item) {
            try {
                // Parseamos la fecha y la convertimos al formato Y-m-d
                $fecha = Carbon::createFromFormat('d-m-Y g:i a.', $item->fecha_solicitud)->format('Y-m-d');
            } catch (\Exception $e) {
                $fecha = null;
            }

            return [
                'fecha' => $fecha,
            ];
        })
            ->filter(fn($item) => $item['fecha'] !== null)
            ->groupBy('fecha')
            ->map(fn($items) => count($items))
            ->sortKeys();

        // Convertir a un array de objetos tipo [{ fecha: ..., total: ..., acumulado: ... }]
        $acumulado = 0;
        $data = $agrupados->map(function ($count, $fecha) use (&$acumulado) {
            $acumulado += $count;
            return ['fecha' => $fecha, 'total' => $count, 'acumulado' => $acumulado];
        })->values();

        return response()->json($data);
    }
}
