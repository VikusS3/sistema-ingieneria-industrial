<?php

namespace App\Http\Controllers;

use App\Models\Docente;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf as PDF;

class DocenteReporteController extends Controller
{
    public function obtenerReporteDocentes()
    {
        $reporte = Docente::all();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes'], 404);
        }
        return response()->json($reporte);
    }

    public function obtenerReporteDocentesPdf()
    {
        $data = [
            'title' => 'Reporte de docentes',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'docentes' => Docente::all()
        ];

        $pdf = PDF::loadView('reportes.docentes', $data);

        return $pdf->download('reporte-docentes.pdf');
    }


    public function obtenerDocentesActivos()
    {
        $reporte = Docente::where('estado', false)->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes activos'], 404);
        }

        return response()->json($reporte);
    }

    public function obtenerDocentesInactivos()
    {
        $reporte = Docente::where('estado', true)->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes inactivos'], 404);
        }

        return response()->json($reporte);
    }

    public function obtenerDocentesPorGrado($grado)
    {
        $reporte = Docente::where('grado_academico', $grado)->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes con el grado indicado'], 404);
        }

        $data = [
            'title' => 'Reporte de docentes por grado',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'grado' => $grado,
            'docentes' => $reporte
        ];

        $pdf = PDF::loadView('reportes.docentesGrado', $data);

        return $pdf->download("reporte-docentes-{$grado}.pdf");
    }

    public function obtenerDocentesPorContratoPdf($contrato)
    {
        $reporte = Docente::where('contrato', $contrato)->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes con el contrato indicado'], 404);
        }

        $data = [
            'title' => 'Reporte de docentes por contrato',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'contrato' => $contrato,
            'docentes' => $reporte
        ];

        $pdf = PDF::loadView('reportes.docentesContrato', $data);

        return $pdf->download("reporte-docentes-{$contrato}.pdf");
    }

    public function obtenerHorarioPorDocentePdf($idDocente)
    {
        $docente = Docente::with(['horarios.curso', 'horarios.aula'])
            ->where('id_docente', $idDocente)
            ->first(); // Usa first para obtener un solo docente.

        if (!$docente) {
            return response()->json(['message' => 'Docente no encontrado'], 404);
        }

        $data = [
            'docente' => $docente
        ];

        $pdf = PDF::loadView('reportes.horarioDocente', $data);
        return $pdf->download("horario-docente-{$docente->nombre}-{$docente->apellido}.pdf");
    }
}
