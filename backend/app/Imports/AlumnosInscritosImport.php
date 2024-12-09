<?php

namespace App\Imports;

use App\Models\AlumnosInscritos;
use Maatwebsite\Excel\Concerns\ToModel;

class AlumnosInscritosImport implements ToModel
{
    /**
     * @param array $row
     *
     * @return \Illuminate\Database\Eloquent\Model|null
     */

    private $semestre;

    public function __construct($semestre)
    {
        $this->semestre = $semestre;
    }

    public function model(array $row)
    {
        static $rowNumber = 0;
        $rowNumber++;

        if ($rowNumber <= 5) {
            return null;
        }

        return new AlumnosInscritos([
            'nro' => $row[0],
            'facultad' => $row[1],
            'programa' => $row[2],
            'codigo_postulante' => $row[3],
            'apellido_paterno' => $row[4],
            'apellido_materno' => $row[5],
            'nombres' => $row[6],
            'nro_documento' => $row[7],
            'nro_secuencia' => $row[8],
            'telefono_fijo' => $row[9],
            'telefono_celular' => $row[10],
            'correo_electronico' => $row[11],
            'fecha_nacimiento' => $row[12],
            'pais' => $row[13],
            'sexo' => $row[14],
            'estado_civil' => $row[15],
            'domicilio' => $row[16],
            'bachiller' => $row[17],
            'universidad_bachiller' => $row[18],
            'año_bachiller' => $row[19],
            'magister' => $row[20],
            'universidad_magister' => $row[21],
            'año_magister' => $row[22],
            'centro_laboral' => $row[23],
            'cargo_actual' => $row[24],
            'año_cargo' => $row[25],
            'fecha_hora_inscripcion' => $row[26],
            'ap_casada' => $row[27],
            'semestre' => $this->semestre,
            'discapacidad' => $row[28],
            'tipo_discapacidad' => $row[29],
        ]);
    }
}
