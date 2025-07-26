<?php

namespace App\Http\Controllers;

use App\Services\CursosPorAlumnoService;
use App\Exports\ReporteCursosExport;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Facades\Excel;

class ReporteAlumnosCursosController extends Controller
{
    public function generar(Request $request, CursosPorAlumnoService $service)
    {
        $request->validate([
            'matriculados' => 'required|file|mimes:xlsx,xls,csv',
            'cursos'       => 'required|file|mimes:xlsx,xls,csv',
        ]);

        $matFile = $request->file('matriculados');
        $curFile = $request->file('cursos');

        $maestria = $this->inferMaestriaFromFilename($matFile->getClientOriginalName());

        $rows = $service->generar($matFile, $curFile, $maestria);

        return Excel::download(new ReporteCursosExport($rows), 'reporte_alumnos_cursos.xlsx');
    }

    private function inferMaestriaFromFilename(string $filename): string
    {
        $map = [
            'MPM'  => 'Maestría en Project Management',
            'MDE'  => 'Maestría en Dirección de Empresas',
            'MDEIS' => 'Maestría en Dirección de Empresas',
            'MSCM' => 'Maestría en Supply Chain Management',
            'MGOSL' => 'Maestría en Supply Chain Management',
            'MPRLA' => 'Maestría en Prevención de Riesgos Laborales y Ambientales',
            'MII'  => 'Maestría en Ingeniería Industrial',
            'DII'  => 'Doctorado en Ingeniería Industrial',
            'DGE'  => 'Doctorado en Gerencia de Empresas',
        ];

        $upper = strtoupper($filename);
        foreach ($map as $code => $name) {
            if (str_contains($upper, strtoupper($code))) {
                return $name;
            }
        }

        return 'MAESTRÍA DESCONOCIDA';
    }
}
