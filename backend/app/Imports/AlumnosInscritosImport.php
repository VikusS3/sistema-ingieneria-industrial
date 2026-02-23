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
            'ap_casada' => $row[7],
            'nro_documento' => $row[8],
            'nro_secuencia' => $row[9],
            'telefono_fijo' => $row[10],
            'telefono_celular' => $row[11],
            'correo_electronico' => $row[12],
            'fecha_nacimiento' => $row[13],
            'pais' => $row[14],
            'sexo' => $row[15],
            'estado_civil' => $row[16],
            'domicilio' => $row[17],
            'bachiller' => $row[18],
            'universidad_bachiller' => $row[19],
            'año_bachiller' => $row[20],
            'magister' => $row[21],
            'universidad_magister' => $row[22],
            'año_magister' => $row[23],
            'centro_laboral' => $row[24],
            'cargo_actual' => $row[25],
            'año_cargo' => $row[26],
            'fecha_hora_inscripcion' => $row[27],
            'semestre' => $this->semestre,
            'discapacidad' => $row[28],
            'tipo_discapacidad' => $row[29],
        ]);
    }
}
