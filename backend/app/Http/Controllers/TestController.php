<?php

namespace App\Http\Controllers;

use App\Imports\TestImport;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;

class TestController extends Controller
{
    public function importar(Request $request)
    {
        $request->validate([
            'archivo' => 'required|mimes:xlsx,xls,csv|max:2048',
        ]);

        Excel::import(new TestImport, $request->file('archivo'));

        return response()->json(['message' => 'Archivo de prueba importado exitosamente.']);
    }
}
