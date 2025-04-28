<?php

namespace App\Imports;

use App\Models\AlumnosMat;
use Maatwebsite\Excel\Concerns\ToModel;

class AlumnosMatImport implements ToModel
{
    /**
     * @param array $row
     *
     * @return \Illuminate\Database\Eloquent\Model|null
     */

    private $cod_maestria;

    public function __construct($cod_maestria)
    {
        $this->cod_maestria = $cod_maestria;
    }

    public function model(array $row)
    {
        static $rowNumber = 0;
        $rowNumber++;

        // Ignore the first two rows (header rows)
        if ($rowNumber <= 1) {
            return null;
        }

        return new AlumnosMat([
            'cod_alumno' => $row[0],
            'ape_paterno' => $row[1],
            'ape_materno' => $row[2],
            'nom_alumno' => $row[3],
            'anio_ingreso' => $row[4],
            'cod_semestre' => $row[5],
            'cod_plan' => $row[6],
            'cod_especialidad' => $row[7],
            'cod_asignatura' => $row[8],
            'cod_seccion' => $row[9],
            'num_ciclo_ano_asig' => $row[10],
            'cod_grupo' => $row[11],
            'cod_aula' => $row[12],
            'cod_maestria' => $this->cod_maestria,
            'des_asignatura' => $row[13],
            'num_creditaje' => $row[14],
            'mod_user' => $row[15],
            'mod_fecha' => $row[16],
            'rep_plan_actual' => $row[17],
            'sede_alumno' => $row[18],
            'rep_x_equiv' => $row[19],
            'coe_alumno' => $row[20],
        ]);
    }
}
