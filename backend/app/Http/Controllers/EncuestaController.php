<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Imports\EncuestaImport;
use App\Models\Encuesta;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;

class EncuestaController extends Controller
{
    public function importar(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:xlsx,xls'
        ]);

        try {
            Encuesta::truncate();
            Excel::import(new EncuestaImport, $request->file('file'));
            return response()->json(['message' => 'Archivo importado correctamente']);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error en la importación', 'detalle' => $e->getMessage()], 500);
        }
    }

    public function index()
    {
        $encuestas = Encuesta::all();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas.']);
        }

        return response()->json($encuestas);
    }
}
