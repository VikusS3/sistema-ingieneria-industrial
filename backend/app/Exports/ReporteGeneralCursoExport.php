<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithHeadings;

class ReporteGeneralCursoExport implements FromArray, WithHeadings
{
    protected $reporte;

    public function __construct(array $reporte)
    {
        $this->reporte = $reporte;
    }

    public function array(): array
    {
        // Convertimos a un arreglo de arreglos (cada fila del Excel)
        return array_map(function ($fila) {
            return [
                $fila['programa'],
                $fila['curso'],
                $fila['seccion'] ?? 1,
                $fila['ciclo'],
                $fila['docente'],
                $fila['matriculados'],
                $fila['respuestas'],
                $fila['porcentaje_respondidas'],
                $fila['porcentaje_faltantes'],
                //$fila['es_selectivo'] ? 'Sí' : 'No',
            ];
        }, collect($this->reporte)->sortByDesc('programa')->toArray());
    }

    public function headings(): array
    {
        return [
            'Programa',
            'Curso',
            'Sección',
            'Ciclo',
            'Docente',
            'Matriculados',
            'Respuestas',
            'Porcentaje Respondidas',
            'Porcentaje Faltantes',
            //'¿Es Selectivo?',
        ];
    }
}
