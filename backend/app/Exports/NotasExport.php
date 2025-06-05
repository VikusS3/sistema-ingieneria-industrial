<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromView;
use Illuminate\Contracts\View\View;

class NotasExport implements FromView
{
    protected $data;

    public function __construct(array $data)
    {
        $this->data = $data;
    }

    public function view(): View
    {
        return view('exports.notas_excel', [
            'curso' => $this->data['curso'],
            'ciclo' => $this->data['ciclo'],
            'seccion' => $this->data['seccion'],
            'alumnos' => $this->data['alumnos'],
        ]);
    }
}
