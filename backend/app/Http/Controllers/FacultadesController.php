<?php

namespace App\Http\Controllers;

use App\Models\Facultades;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf as PDF;
use Illuminate\Support\Facades\DB;

class FacultadesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Facultades::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'unidad_posgrado' => 'required|string|max:100',
            'vacantes_posgrado' => 'required|integer',
            'postulantes_posgrado' => 'required|integer',
        ]);

        $facultad = Facultades::create($request->all());

        return response()->json($facultad, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $facultad = Facultades::findOrFail($id);
        if (!$facultad) {
            return response()->json(['error' => 'Facultad no encontrada'], 404);
        }
        return response()->json($facultad);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $facultad = Facultades::find($id);

        if (!$facultad) {
            return response()->json(['message' => 'No encontrada'], 404);
        }

        $request->validate([
            'unidad_posgrado' => 'sometimes|required|string|max:255',
            'vacantes_posgrado' => 'sometimes|required|integer|min:0',
            'postulantes_posgrado' => 'sometimes|required|integer|min:0',
        ]);

        $facultad->update($request->all());

        return response()->json($facultad);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $facultad = Facultades::find($id);

        if (!$facultad) {
            return response()->json(['message' => 'No encontrada'], 404);
        }

        $facultad->delete();

        return response()->json(['message' => 'Facultad eliminada correctamente']);
    }


    public function tasaCumplimientoVacantes()
    {
        $facultades = Facultades::all();

        $reporte = $facultades->map(function ($facultad) {
            $vacantes = $facultad->vacantes_posgrado;
            $postulantes = $facultad->postulantes_posgrado;

            $porcentaje = $vacantes > 0
                ? round(($postulantes / $vacantes) * 100, 2)
                : 0;

            // Obtener nombre limpio (sin "Facultad de")
            $nombreOriginal = strtoupper($facultad->unidad_posgrado); // Todo a mayúsculas

            // Caso especial: INGENIERIA GEOLOGICA, MINERA, METALURGICA Y GEOGRAFICA
            if (strpos($nombreOriginal, 'INGENIERIA GEOLOGICA, MINERA, METALURGICA Y GEOGRAFICA') !== false) {
                $nombreLimpio = 'ING. GEOLOGICA MINERA';
            } else {
                $nombreLimpio = preg_replace('/^FACULTAD (DE|EN)\s+(CIENCIAS\s+)?/i', '', $nombreOriginal); // Quitar "FACULTAD DE" o "FACULTAD EN" y opcionalmente "CIENCIAS"
                $nombreLimpio = preg_replace('/[\(\)]/', '', $nombreLimpio); // Eliminar paréntesis
                $nombreLimpio = preg_replace('/INGENIERIA/', 'ING.', $nombreLimpio); // Si sale "INGENIERIA" ponerle solo "ING."
            }

            return [
                'unidad_posgrado' => trim($nombreLimpio), // Solo el nombre limpio, en mayúsculas
                'vacantes_posgrado' => $vacantes,
                'postulantes_posgrado' => $postulantes,
                'porcentaje_cumplimiento' => $porcentaje . '%',
                'porcentaje_valor' => $porcentaje,
            ];
        });

        return response()->json($reporte);
    }





    /**
     * Generate a PDF report of facultades.
     */
    public function obtenerReporteFacultades()
    {
        $reporte = Facultades::all();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron facultades'], 404);
        }
        $data = [
            'title' => 'Reporte de facultades',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'reporte' => $reporte,

        ];
        $pdf = PDF::loadView('reportes.facultades', $data);
        return $pdf->download('reporte-facultades.pdf');
    }
}
