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
            'file' => 'required|file|mimes:xlsx,xls',
            'formulario_id' => 'required|exists:formularios,id'
        ]);

        try {
            $formularioId = $request->input('formulario_id');

            // Puedes eliminar solo las encuestas de ese formulario si deseas reemplazar
            Encuesta::where('formulario_id', $formularioId)->delete();

            // Importar con formulario_id
            Excel::import(new EncuestaImport($request->formulario_id), $request->file('file'));


            return response()->json(['message' => 'Archivo importado correctamente']);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error en la importación', 'detalle' => $e->getMessage()], 500);
        }
    }


    public function listarPorFormulario(Request $request)
    {
        $request->validate([
            'formulario_id' => 'required|exists:formularios,id'
        ]);

        $formularioId = $request->input('formulario_id');

        $encuestas = Encuesta::where('formulario_id', $formularioId)->get();

        if ($encuestas->isEmpty()) {
            return response()->json(['message' => 'No hay encuestas en este formulario.']);
        }

        return response()->json($encuestas);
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
