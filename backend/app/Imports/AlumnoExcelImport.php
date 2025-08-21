<?php

namespace App\Imports;

use App\Models\AlumnoExcel;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class AlumnoExcelImport implements ToModel, WithHeadingRow
{

    protected $cod_maestria;
    public function __construct($cod_maestria)
    {
        $this->cod_maestria = $cod_maestria;
    }

    public function model(array $row)
    {
        return \App\Models\AlumnoExcel::updateOrCreate(
            [
                'cod_alumno' => $row['cod_alumno'], // campo clave para buscar el registro
            ],
            [
                'ape_paterno'      => $row['ape_paterno'],
                'ape_materno'      => $row['ape_materno'],
                'nom_alumno'       => $row['nom_alumno'],
                'cod_plan'         => $row['cod_plan'],
                'cod_especialidad' => $row['cod_especialidad'],
                'ppd_hist'         => $row['ppd_hist'],
                'anio_ingreso'     => $row['anio_ingreso'],
                'cod_sem_ult_mat'  => $row['cod_sem_ult_mat'],
                'cod_maestria'     => $this->cod_maestria,
            ]
        );
    }
}
