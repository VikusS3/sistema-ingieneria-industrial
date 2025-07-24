<?php

namespace App\Imports;

use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Illuminate\Support\Collection;

class CursosCodigosImport implements ToCollection, WithHeadingRow
{
    public Collection $rows;

    public function collection(Collection $rows)
    {
        $this->rows = $rows->map(function ($row) {
            return [
                'programa'        => (string) ($row['programa'] ?? ''),
                'nombre'          => (string) ($row['nombre'] ?? ''),
                'ciclo'           => (string) ($row['ciclo'] ?? ''),    // <-- agregado
                'seccion'         => (string) ($row['sección'] ?? $row['seccion'] ?? ''), // <-- agregado (ojo con tilde)
                'codigo_generado' => (string) ($row['código generado'] ?? $row['codigo_generado'] ?? ''),
            ];
        });;
    }
}
