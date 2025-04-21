<?php

namespace App\Imports;

use App\Models\AlumnosMatriculados;
use Maatwebsite\Excel\Concerns\ToModel;

class AlumnosMatriculadosImport implements ToModel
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

        // Ignore the first two rows (header rows)
        if ($rowNumber <= 2) {
            return null;
        }

        return new AlumnosMatriculados([
            'codigo_sm' => $row[0],
            'dni' => $row[1],
            'alumno' => $row[2],
            'programa' => $row[3],
            'semestre' => $this->semestre,
            'curso' => $row[4],
            'course1' => $row[5],
            'course2' => $row[6],
            'course3' => $row[7],
            'course4' => $row[8],
            'fecha_solicitud' => $row[9],
        ]);
    }
}
