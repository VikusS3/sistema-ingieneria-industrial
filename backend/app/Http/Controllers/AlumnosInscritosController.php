<?php

namespace App\Http\Controllers;

use App\Imports\AlumnosInscritosImport;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;


class AlumnosInscritosController extends Controller
{
    public function importar(Request $request)
    {
        $request->validate([
            'archivo' => 'required|mimes:xlsx,xls,csv|max:2048',
        ]);

        Excel::import(new AlumnosInscritosImport, $request->file('archivo'));

        return response()->json(['message' => 'Archivo de alumnos inscritos importado exitosamente.']);
    }
}
