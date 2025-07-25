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
        $this->rows = $rows->map(function ($row) {
            return [
                'cod_alumno'         => $row['cod_alumno'] ?? null,
                'ape_paterno'        => $row['ape_paterno'] ?? null,
                'ape_materno'        => $row['ape_materno'] ?? null,
                'nom_alumno'         => $row['nom_alumno'] ?? null,
                'anio_ingreso'       => $row['anio_ingreso'] ?? null,
                'cod_semestre'       => $row['cod_semestre'] ?? null,
                'cod_plan'           => $row['cod_plan'] ?? null,
                'cod_especialidad'   => $row['cod_especialidad'] ?? null,
                'cod_asignatura'     => $row['cod_asignatura'] ?? null,
                'cod_seccion'        => $row['cod_seccion'] ?? null,
                'num_ciclo_ano_asig' => $row['num_ciclo_ano_asig'] ?? null,
                'cod_grupo'          => $row['cod_grupo'] ?? null, // <- importante para GE
                'cod_aula'           => $row['cod_aula'] ?? null,
                'des_asignatura'     => $row['des_asignatura'] ?? null,
                'num_creditaje'      => $row['num_creditaje'] ?? null,
                'mod_user'           => $row['mod_user'] ?? null,
                'mod_fecha'          => $row['mod_fecha'] ?? null,
                'rep_plan_actual'    => $row['rep_plan_actual'] ?? null,
                'sede_alumno'        => $row['sede_alumno'] ?? null,
                'rep_x_equiv'        => $row['rep_x_equiv'] ?? null,
                'coe_alumno'         => $row['coe_alumno'] ?? null,
                'count'              => $row['count'] ?? null,
                'maestria'           => $this->maestria,
            ];
        });
    }
}
