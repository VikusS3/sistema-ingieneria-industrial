<?php

namespace App\Imports;

use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class MatriculadosImport implements ToCollection, WithHeadingRow
{
    public Collection $rows;
    private string $maestria;

    public function __construct(string $maestria)
    {
        $this->maestria = $maestria;
    }

    public function collection(Collection $rows)
    {
        // $rows YA NO incluye la fila de encabezado y trae claves por nombre de columna.
        // Ajusta las llaves entre [] a las que realmente trae tu Excel.
        // Haz un dd($rows->first()) si no estás seguro.
        $this->rows = $rows->map(function ($row) {
            return [
                'cod_alumno'     => $row['cod_alumno']     ?? $row[0]  ?? null,
                'ape_paterno'    => $row['ape_paterno']    ?? $row[1]  ?? null,
                'ape_materno'    => $row['ape_materno']    ?? $row[2]  ?? null,
                'nom_alumno'     => $row['nom_alumno']     ?? $row[3]  ?? null,
                'cod_seccion'    => $row['cod_seccion']    ?? $row[10] ?? null,
                'num_ciclo_ano_asig' => $row['num_ciclo_ano_asig'] ?? $row[11] ?? null,
                'des_asignatura' => $row['des_asignatura'] ?? $row[14] ?? null,
                'maestria'       => $this->maestria, // <- inyectada desde el filename
            ];
        });
    }
}
