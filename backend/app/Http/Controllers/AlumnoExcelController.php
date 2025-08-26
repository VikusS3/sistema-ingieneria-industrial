<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;
use App\Imports\AlumnoExcelImport;
use App\Models\AlumnoExcel;
use Barryvdh\DomPDF\Facade\Pdf as PDF;
use Illuminate\Support\Facades\DB;

class AlumnoExcelController extends Controller
{
    public function importar(Request $request)
    {
        $request->validate([
            'file' => 'required|mimes:xlsx,xls,csv',
            'cod_maestria' => 'required|string|max:50',
        ]);

        Excel::import(
            new AlumnoExcelImport($request->cod_maestria),
            $request->file('file')
        );

        return response()->json(['message' => 'Datos importados correctamente']);
    }

    public function index()
    {
        try {
            $alumnos = AlumnoExcel::orderBy('created_at', 'asc')->get();
            if ($alumnos->isEmpty()) {
                return response()->json(['message' => 'No se encontraron alumnos.'], 404);
            }
            return response()->json($alumnos, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener los alumnos.', 'error' => $e->getMessage()], 500);
        }
    }


    public function deleteAlumnos($cod_maestria, $cod_sem_ult_mat)
    {

        try {
            $eliminados = AlumnoExcel::where('cod_maestria', $cod_maestria)
                ->where('cod_sem_ult_mat', $cod_sem_ult_mat)
                ->delete();

            return response()->json([
                'message' => 'Alumnos eliminados correctamente',
                'total_eliminados' => $eliminados
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error al eliminar los alumnos.',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    //funciones para estadisticas

    public function getTotalEgresadosPorSemestre()
    {
        try {
            $totalPorSemestre = AlumnoExcel::select('cod_sem_ult_mat', DB::raw('COUNT(*) as total'))
                ->groupBy('cod_sem_ult_mat')
                ->get();
            return response()->json($totalPorSemestre, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener el total de egresados.', 'error' => $e->getMessage()], 500);
        }
    }

    public function getTotalEgresadosPorMaestria()
    {
        try {
            $totalPorMaestria = AlumnoExcel::select('cod_maestria', DB::raw('COUNT(*) as total'))
                ->groupBy('cod_maestria')
                ->get();
            return response()->json($totalPorMaestria, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener el total de egresados.', 'error' => $e->getMessage()], 500);
        }
    }

    public function getTotalEgresadosPorAnioIngreso()
    {
        try {
            $totalPorAnioIngreso = AlumnoExcel::select('anio_ingreso', DB::raw('COUNT(*) as total'))
                ->groupBy('anio_ingreso')
                ->get();
            return response()->json($totalPorAnioIngreso, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener el total de egresados.', 'error' => $e->getMessage()], 500);
        }
    }
}
