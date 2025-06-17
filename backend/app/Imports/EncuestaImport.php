<?php

namespace App\Imports;

use App\Models\Encuesta;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;
use PhpOffice\PhpSpreadsheet\Shared\Date;
use Carbon\Carbon;

class EncuestaImport implements ToCollection
{
    public function collection(Collection $rows)
    {
        // Elimina la fila de encabezado
        $rows->shift();

        $valorFecha = $rows[0][0] ?? null;

        if (is_numeric($valorFecha)) {
            $marcaTemporal = Date::excelToDateTimeObject($valorFecha)->format('Y-m-d H:i:s');
        } else {
            try {
                $marcaTemporal = Carbon::parse($valorFecha)->format('Y-m-d H:i:s');
            } catch (\Exception $e) {
                $marcaTemporal = null;
            }
        }


        foreach ($rows as $fila) {

            //combinar los valores de las columas duplicadas:
            $ciclo = null;
            for ($i = 2; $i <= 8; $i++) {
                if (!empty($fila[$i])) {
                    $ciclo = $fila[$i];
                    break;
                }
            }

            $cursoDocente = null;
            for ($i = 9; $i <= 36; $i++) {
                if (!empty($fila[$i])) {
                    $cursoDocente = $fila[$i];
                    break;
                }
            }

            Encuesta::create([
                'marca_temporal' => $marcaTemporal,
                'programa' => $fila[1] ?? null,
                'ciclo' => $ciclo,
                'curso_docente' => $cursoDocente,

                'motivacion' => $fila[38] ?? null,
                'claridad' => $fila[39] ?? null,
                'metodos' => $fila[40] ?? null,
                'actitud' => $fila[41] ?? null,

                'objetivos' => $fila[42] ?? null,
                'material' => $fila[43] ?? null,
                'expectativas' => $fila[44] ?? null,
                'novedad' => $fila[45] ?? null,

                'soporte' => $fila[46] ?? null,
                'comunicacion' => $fila[47] ?? null,
                'tramites' => $fila[48] ?? null,
                'respuesta' => $fila[49] ?? null,

                'sugerencia' => $fila[50] ?? null,
            ]);
        }
    }
}
