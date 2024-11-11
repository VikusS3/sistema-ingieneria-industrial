<?php

namespace App\Http\Controllers;

use App\Models\Curso;
use App\Models\Delegado;
use App\Models\Docente;
use App\Models\Programa;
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

    /*Fin de los reportes que involucran a los silabus */

    /* ==================================================================================================== */

    /*Reportes para los delegados */
    public function obtenerReporteDelegados()
    {
        $reporte = Delegado::all();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron delegados'], 404);
        }
        return response()->json($reporte);
    }

    public function obtenerReporteDelegadosActivosPdf()
    {
        $delegados = Delegado::where('estado', 'activo')->get();
        $data = [
            'title' => 'Reporte de delegados activos',
            'date'  => now()->format('d-m-Y'),
            'delegados' => $delegados
        ];

        $pdf = PDF::loadView('reportes.delegados', $data);
        // $pdf->setPaper('A4', 'landscape');  // Puede usar 'portrait' si prefieres vertical
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);
        $pdf->set_option('isRemoteEnabled', true);
        return $pdf->download('reporte-delegados-activos.pdf');
    }

    /*Fin de los reportes que involucran a los delegados */

    /* ==================================================================================================== */

    /*Reportes para los cursos */
    public function obtenerReporteCursos()
    {
        $reporte = Curso::with('programa', 'delegado')->get();
        if ($reporte->isEmpty()) {
            return response()->json(['message' => 'No se encontraron cursos'], 404);
        }
        return response()->json($reporte);
    }

    // public function obtenerReporteCursosMiiPdf()
    // {
    //     // Obtén el programa según el código
    //     $programa = Programa::where('codigo', 'MII')->first();


    //     // Obtén los cursos relacionados con el programa
    //     $reporte = Curso::with('programa', 'delegado')
    //         ->where('id_programa', $programa->id_programa)
    //         ->get();

    //     // recorrer los cursos para obtener los datos de las relaciones
    //     foreach ($reporte as $curso) {
    //         $curso->programa = $curso->programa()->first();
    //         $curso->delegado = $curso->delegado()->first();
    //     }

    //     $data = [
    //         'title' => 'Reporte de cursos MII',
    //         'date'  => now()->format('d-m-Y'),
    //         'cursos' => $reporte
    //     ];

    //     $pdf = PDF::loadView('reportes.cursos-mii', $data);
    //     // $pdf->setPaper('A4', 'landscape');  // Puede usar 'portrait' si prefieres vertical
    //     $pdf->set_option('isHtml5ParserEnabled', true);
    //     $pdf->set_option('isPhpEnabled', true);
    //     $pdf->set_option('isRemoteEnabled', true);


    //     return $pdf->download('reporte-cursos-mii.pdf');
    // }

    // public function obtenerReporteCursosMdePdf()
    // {
    //     // Obtén el programa según el código
    //     $programa = Programa::where('codigo', 'MDE')->first();

    //     // Obtén los cursos relacionados con el programa
    //     $reporte = Curso::with('programa', 'delegado')
    //         ->where('id_programa', $programa->id_programa)
    //         ->get();

    //     // recorrer los cursos para obtener los datos de las relaciones
    //     foreach ($reporte as $curso) {
    //         $curso->programa = $curso->programa()->first();
    //         $curso->delegado = $curso->delegado()->first();
    //     }

    //     $data = [
    //         'title' => 'Reporte de cursos MDE',
    //         'date'  => now()->format('d-m-Y'),
    //         'cursos' => $reporte
    //     ];

    //     $pdf = PDF::loadView('reportes.cursos-mde', $data);
    //     // $pdf->setPaper('A4', 'landscape');  // Puede usar 'portrait' si prefieres vertical
    //     $pdf->set_option('isHtml5ParserEnabled', true);
    //     $pdf->set_option('isPhpEnabled', true);
    //     $pdf->set_option('isRemoteEnabled', true);


    //     return $pdf->download('reporte-cursos-mde.pdf');
    // }

    // public function obtenerReporteCursosMscmPdf()
    // {
    //     // Obtén el programa según el código
    //     $programa = Programa::where('codigo', 'MSCM')->first();

    //     // Obtén los cursos relacionados con el programa
    //     $reporte = Curso::with('programa', 'delegado')
    //         ->where('id_programa', $programa->id_programa)
    //         ->get();

    //     // recorrer los cursos para obtener los datos de las relaciones
    //     foreach ($reporte as $curso) {
    //         $curso->programa = $curso->programa()->first();
    //         $curso->delegado = $curso->delegado()->first();
    //     }

    //     $data = [
    //         'title' => 'Reporte de cursos MSCM',
    //         'date'  => now()->format('d-m-Y'),
    //         'cursos' => $reporte
    //     ];

    //     $pdf = PDF::loadView('reportes.cursos-mde', $data);
    //     // $pdf->setPaper('A4', 'landscape');  // Puede usar 'portrait' si prefieres vertical
    //     $pdf->set_option('isHtml5ParserEnabled', true);
    //     $pdf->set_option('isPhpEnabled', true);
    //     $pdf->set_option('isRemoteEnabled', true);

    //     return $pdf->download('reporte-cursos-mscm.pdf');
    // }
    public function obtenerReporteCursosPdf($codigoPrograma)
    {
        // Obtén el programa según el código
        $programa = Programa::where('codigo', $codigoPrograma)->first();

        // Verificar si el programa existe
        if (!$programa) {
            return response()->json(['message' => 'Programa no encontrado'], 404);
        }

        // Obtén los cursos relacionados con el programa
        $reporte = Curso::with('programa', 'delegado')
            ->where('id_programa', $programa->id_programa)
            ->get();

        // Datos para la plantilla
        $data = [
            'title' => "Reporte de cursos {$programa->nombre}",
            'date'  => now()->format('d-m-Y'),
            'cursos' => $reporte,
            'nombrePrograma' => $programa->nombre,
        ];

        // Generación del PDF usando la vista genérica
        $pdf = PDF::loadView('reportes.cursos', $data);
        // Configuración opcional del PDF
        $pdf->set_option('isHtml5ParserEnabled', true);
        $pdf->set_option('isPhpEnabled', true);
        $pdf->set_option('isRemoteEnabled', true);

        // Descargar el archivo PDF con un nombre dinámico basado en el programa
        return $pdf->download("reporte-cursos-{$codigoPrograma}.pdf");
    }
}
