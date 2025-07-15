<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromArray;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithStyles;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class EvaluacionDocenteExport implements FromArray, WithHeadings, WithStyles
{
    protected $datos;
    protected $datosOrdenados;

    public function __construct(array $datos)
    {
        $this->datos = $datos;
    }

    public function array(): array
    {
        // Ordenar de mayor a menor nota
        $this->datosOrdenados = collect($this->datos)
            ->sortByDesc('nota_final')
            ->values()
            ->toArray();

        return array_map(function ($fila) {
            return [
                $fila['programa'],
                $fila['curso'],
                $fila['seccion'],
                $fila['ciclo'],
                $fila['docente'],
                $fila['nota_final'] . '%',
            ];
        }, $this->datosOrdenados);
    }

    public function headings(): array
    {
        return ['Programa', 'Curso', 'Sección', 'Ciclo', 'Docente', 'Nota Final (%)'];
    }

    public function styles(Worksheet $sheet)
    {
        $styles = [
            1 => ['font' => ['bold' => true]], // Encabezado en negrita
        ];

        foreach ($this->datosOrdenados as $index => $fila) {
            if ($fila['nota_final'] < 75) {
                $rowIndex = $index + 2; // +2 por encabezado
                $styles["A{$rowIndex}:F{$rowIndex}"] = [
                    'font' => ['color' => ['rgb' => 'FF0000']],
                ];
            }
        }

        return $styles;
    }
}
