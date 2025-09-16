<?php

namespace App\Imports;

use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class MatriculadosImport implements ToCollection, WithHeadingRow
{
    public Collection $rows;
    private string $maestria;

    // Mapa de equivalencias entre cabeceras originales y alternativas
    private array $headerMap = [
        // Alumno
        'cod_alumno'       => 'cod_alumno',
        'codigo'           => 'cod_alumno',

        'ape_paterno'      => 'ape_paterno',
        'apellido_paterno' => 'ape_paterno',

        'ape_materno'      => 'ape_materno',
        'apellido_materno' => 'ape_materno',

        'nom_alumno'       => 'nom_alumno',
        'nombres'          => 'nom_alumno',

        'anio_ingreso'     => 'anio_ingreso',
        'anio_ingreso'     => 'anio_ingreso',

        'cod_semestre'     => 'cod_semestre',
        'semestre'         => 'cod_semestre',

        'cod_plan'         => 'cod_plan',
        'plan'             => 'cod_plan',

        'cod_especialidad' => 'cod_especialidad',
        'especialidad'     => 'cod_especialidad',

        'cod_asignatura'   => 'cod_asignatura',
        'cod_asignatura'   => 'cod_asignatura',

        'cod_seccion'      => 'cod_seccion',
        'seccion'          => 'cod_seccion',

        'num_ciclo_ano_asig' => 'num_ciclo_ano_asig',
        'num_ciclo_ano_asig' => 'num_ciclo_ano_asig',

        'cod_grupo'        => 'cod_grupo',
        'cod_grupo'        => 'cod_grupo',

        'cod_aula'         => 'cod_aula',
        'cod_aula'         => 'cod_aula',

        'des_asignatura'   => 'des_asignatura',
        'asigantura'       => 'des_asignatura', // ojo, viene con typo en el Excel alternativo

        'num_creditaje'    => 'num_creditaje',
        'creditaje'        => 'num_creditaje',

        'mod_user'         => 'mod_user',
        'usuario_matricula' => 'mod_user',

        'mod_fecha'        => 'mod_fecha',
        'fecha_matricula'  => 'mod_fecha',

        'rep_plan_actual'  => 'rep_plan_actual',
        'repitencias_p_actual' => 'rep_plan_actual',

        'sede_alumno'      => 'sede_alumno',
        'sede'             => 'sede_alumno',

        'rep_x_equiv'      => 'rep_x_equiv',
        'repitencias_equivalencia' => 'rep_x_equiv',

        'coe_alumno'       => 'coe_alumno',
        'coe_alumno'       => 'coe_alumno',

        'count'            => 'count',
    ];

    public function __construct(string $maestria)
    {
        $this->maestria = $maestria;
    }

    public function collection(Collection $rows)
    {

        $this->rows = $rows->map(function ($row) {
            $normalized = [];

            foreach ($row as $key => $value) {
                $key = strtolower(trim($key)); // normaliza mayúsculas/espacios
                if (isset($this->headerMap[$key])) {
                    $normalized[$this->headerMap[$key]] = $value;
                }
            }

            // Devolvemos todas las claves esperadas
            return [
                'cod_alumno'         => $normalized['cod_alumno'] ?? null,
                'ape_paterno'        => $normalized['ape_paterno'] ?? null,
                'ape_materno'        => $normalized['ape_materno'] ?? null,
                'nom_alumno'         => $normalized['nom_alumno'] ?? null,
                'anio_ingreso'       => $normalized['anio_ingreso'] ?? null,
                'cod_semestre'       => $normalized['cod_semestre'] ?? null,
                'cod_plan'           => $normalized['cod_plan'] ?? null,
                'cod_especialidad'   => $normalized['cod_especialidad'] ?? null,
                'cod_asignatura'     => $normalized['cod_asignatura'] ?? null,
                'cod_seccion'        => $normalized['cod_seccion'] ?? null,
                'num_ciclo_ano_asig' => $normalized['num_ciclo_ano_asig'] ?? null,
                'cod_grupo'          => $normalized['cod_grupo'] ?? null,
                'cod_aula'           => $normalized['cod_aula'] ?? null,
                'des_asignatura'     => $normalized['des_asignatura'] ?? null,
                'num_creditaje'      => $normalized['num_creditaje'] ?? null,
                'mod_user'           => $normalized['mod_user'] ?? null,
                'mod_fecha'          => $normalized['mod_fecha'] ?? null,
                'rep_plan_actual'    => $normalized['rep_plan_actual'] ?? null,
                'sede_alumno'        => $normalized['sede_alumno'] ?? null,
                'rep_x_equiv'        => $normalized['rep_x_equiv'] ?? null,
                'coe_alumno'         => $normalized['coe_alumno'] ?? null,
                'count'              => $normalized['count'] ?? null,
                'maestria'           => $this->maestria,
            ];
        });
    }
}
