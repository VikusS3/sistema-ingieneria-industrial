<?php

namespace App\Http\Controllers;

use App\Models\Docente;
use App\Models\Silabus;
use App\Models\Sustentaciones;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf as PDF;
use Illuminate\Support\Facades\Log;

class ReporteController extends Controller
{

    /*Reportes para obtener los docentes */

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
            'date'  => now()->format('d-m-Y'),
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

    /*Fin de los reportes que involucran a los docentes */

    /* ==================================================================================================== */

    /*Reportes para Sustentaciones */
    public function obtenerReporteSustentaciones()
    {
        $reporte = Sustentaciones::with('jurado_presidente', 'jurado_examinador_1', 'jurado_examinador_2', 'asesor')->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron sustentaciones'], 404);
        }
        return response()->json($reporte);
    }

    public function obtenerReporteSustentacionesPdf()
    {
        $sustentaciones = Sustentaciones::all();
        foreach ($sustentaciones as $sustentacion) {
            $sustentacion->jurado_presidente = $sustentacion->jurado_presidente()->first();
            $sustentacion->jurado_examinador_1 = $sustentacion->jurado_examinador_1()->first();
            $sustentacion->jurado_examinador_2 = $sustentacion->jurado_examinador_2()->first();
            $sustentacion->asesor = $sustentacion->asesor()->first();
        }

        $data = [
            'title' => 'Reporte de sustentaciones',
            'date'  => now()->format('d-m-Y'),
            'sustentaciones' => $sustentaciones
        ];

        $pdf = PDF::loadView('reportes.sustentaciones', $data);
        // $pdf->setPaper('A4', 'landscape');  // Puede usar 'portrait' si prefieres vertical
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);

        return $pdf->download('reporte-sustentaciones.pdf');
    }

    public function obtenerSustentacionesPendientes()
    {
        $reporte = Sustentaciones::where('estado', 'Pendiente')->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron sustentaciones aprobadas'], 404);
        }

        return response()->json($reporte);
    }

    public function obtenerSustentacionesFinalizadas()
    {
        $reporte = Sustentaciones::where('estado', 'Finalizado')->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron sustentaciones finalizadas'], 404);
        }

        return response()->json($reporte);
    }

    /*Fin de los reportes que involucran a las sustentaciones */

    /* ==================================================================================================== */

    /*Reportes para los silabos */
    public function obtenerReporteSilabus()
    {
        $reporte = Silabus::with('docente', 'programa', 'curso', 'semestre')->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron silabos'], 404);
        }
        return response()->json($reporte);
    }

    public function obtenerReporteSilabusEntregadosPdf()
    {
        $silabus = Silabus::where('entregado', 1)->get();
        //recorrer los silabus para obtener los datos de las relaciones
        foreach ($silabus as $silabu) {
            $silabu->docente = $silabu->docente()->first();
            $silabu->programa = $silabu->programa()->first();
            $silabu->curso = $silabu->curso()->first();
            $silabu->semestre = $silabu->semestre()->first();
        }

        $data = [
            'title' => 'Reporte de silabus entregados',
            'date'  => now()->format('d-m-Y'),
            'silabus' => $silabus
        ];

        $pdf = PDF::loadView('reportes.silabus', $data);
        // $pdf->setPaper('A4', 'landscape');  // Puede usar 'portrait' si prefieres vertical
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);
        $pdf->set_option('isRemoteEnabled', true);
        return $pdf->download('reporte-silabus-entregados.pdf');
    }
}
