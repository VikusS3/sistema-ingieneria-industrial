<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\FusionCursosUsuariosService;
use App\Exports\FusionExport;
use Maatwebsite\Excel\Facades\Excel;

class FusionController extends Controller
{
    public function fusionar(Request $request, FusionCursosUsuariosService $service)
    {
        $request->validate([
            'cursos' => 'required|file|mimes:xlsx,xls,csv',
            'usuarios' => 'required|file|mimes:xlsx,xls,csv',
        ]);

        $fusion = $service->generar(
            $request->file('cursos'),
            $request->file('usuarios')
        );

        return Excel::download(new FusionExport($fusion), 'fusion.xlsx');
    }
}
