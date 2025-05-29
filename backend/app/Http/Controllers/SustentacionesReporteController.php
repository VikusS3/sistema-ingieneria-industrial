<?php

namespace App\Http\Controllers;

use App\Models\Sustentaciones;
use Barryvdh\DomPDF\Facade\Pdf as PDF;
use Illuminate\Http\Request;

class SustentacionesReporteController extends Controller
{
    public function obtenerReporteSustentaciones()
    {
        $reporte = Sustentaciones::with('jurado_presidente', 'jurado_examinador_1', 'jurado_examinador_2', 'asesor')->orderBy('nombre_sustentador', 'asc')->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron sustentaciones'], 404);
        }
        return response()->json($reporte);
    }

    public function obtenerReporteSustentacionesPdf()
    {
        $sustentaciones = Sustentaciones::orderBy('nombre_sustentador', 'asc')->get();
        foreach ($sustentaciones as $sustentacion) {
            $sustentacion->jurado_presidente = $sustentacion->jurado_presidente()->first();
            $sustentacion->jurado_examinador_1 = $sustentacion->jurado_examinador_1()->first();
            $sustentacion->jurado_examinador_2 = $sustentacion->jurado_examinador_2()->first();
            $sustentacion->asesor = $sustentacion->asesor()->first();
        }

        $data = [
            'title' => 'Reporte de sustentaciones',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'sustentaciones' => $sustentaciones
        ];

        $pdf = PDF::loadView('reportes.sustentaciones', $data);
        // $pdf->setPaper('A4', 'landscape');  // Puede usar 'portrait' si prefieres vertical
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);

        return $pdf->download('reporte-sustentaciones.pdf');
    }

    public function obtenerSustentacionesPendientesPdf()
    {
        $reporte = Sustentaciones::where('estado', 'Pendiente')->orderBy('nombre_sustentador', 'asc')->get();
        // if ($reporte->isEmpty()) {
        //     return response()->json(['message' => 'No se encontraron sustentaciones aprobadas'], 404);
        // }

        foreach ($reporte as $sustentacion) {
            $sustentacion->jurado_presidente = $sustentacion->jurado_presidente()->first();
            $sustentacion->jurado_examinador_1 = $sustentacion->jurado_examinador_1()->first();
            $sustentacion->jurado_examinador_2 = $sustentacion->jurado_examinador_2()->first();
            $sustentacion->asesor = $sustentacion->asesor()->first();
        }

        $data = [
            'title' => 'Reporte de sustentaciones pendientes',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'sustentaciones' => $reporte
        ];

        $pdf = PDF::loadView('reportes.sustentaciones', $data);

        return $pdf->download('reporte-sustentaciones-pendientes.pdf');
    }

    public function obtenerSustentacionesFinalizadasPdf()
    {
        $reporte = Sustentaciones::where('estado', 'Finalizado')->orderBy('nombre_sustentador', 'asc')->get();
        // if ($reporte->isEmpty()) {
        //     return response()->json(['message' => 'No se encontraron sustentaciones finalizadas'], 404);
        // }

        foreach ($reporte as $sustentacion) {
            $sustentacion->jurado_presidente = $sustentacion->jurado_presidente()->first();
            $sustentacion->jurado_examinador_1 = $sustentacion->jurado_examinador_1()->first();
            $sustentacion->jurado_examinador_2 = $sustentacion->jurado_examinador_2()->first();
            $sustentacion->asesor = $sustentacion->asesor()->first();
        }

        $data = [
            'title' => 'Reporte de sustentaciones finalizadas',
            'date'  => now()->setTimezone('America/Lima')->format('d-m-Y'),
            'sustentaciones' => $reporte
        ];

        $pdf = PDF::loadView('reportes.sustentaciones', $data);

        return $pdf->download('reporte-sustentaciones-finalizadas.pdf');
    }
}
