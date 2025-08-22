<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;
use App\Imports\AlumnoExcelImport;
use App\Models\AlumnoExcel;
use Barryvdh\DomPDF\Facade\Pdf as PDF;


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


    public function deleteAlumnos(Request $request)
    {
        $request->validate([
            'cod_maestria' => 'required|string|max:50',
            'cod_sem_ult_mat' => 'required|string|max:50',
        ]);

        try {
            $eliminados = AlumnoExcel::where('cod_maestria', $request->cod_maestria)
                ->where('cod_sem_ult_mat', $request->cod_sem_ult_mat)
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
}
