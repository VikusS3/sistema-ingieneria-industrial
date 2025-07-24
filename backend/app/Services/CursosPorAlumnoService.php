<?php

namespace App\Services;

use App\Imports\MatriculadosImport;
use App\Imports\CursosCodigosImport;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Facades\Excel;

class CursosPorAlumnoService
{
    public function generar(UploadedFile $matFile, UploadedFile $curFile, string $maestria): Collection
    {
        // 1) Importar matriculados con maestría inyectada
        $matImport = new MatriculadosImport($maestria);
        Excel::import($matImport, $matFile);
        $matriculados = $matImport->rows;

        // 2) Importar cursos
        $curImport = new CursosCodigosImport();
        Excel::import($curImport, $curFile);
        $cursos = $curImport->rows;

        // 3) Construir mapa (programa + nombre + ciclo + seccionNormalizada) -> código
        $map = [];
        foreach ($cursos as $c) {
            $key = $this->key(
                $c['programa'],
                $c['nombre'],
                $this->normCiclo($c['ciclo']),
                $this->seccionToNumber($c['seccion']) // <-- letra A,B,C,D -> 1,2,3,4
            );
            $map[$key] = $c['codigo_generado'];
        }

        // 4) Agrupar por alumno con sus cursos mapeados
        $grouped = [];
        foreach ($matriculados as $m) {
            $id      = $m['cod_alumno'];
            $key     = $this->key(
                $m['maestria'],
                $m['des_asignatura'],
                $this->normCiclo($m['num_ciclo_ano_asig']),
                $this->normSeccionNumber($m['cod_seccion']) // ya viene como número
            );
            $codigo  = $map[$key] ?? 'SIN_CODIGO';

            if (!isset($grouped[$id])) {
                $grouped[$id] = [
                    'first_name' => $m['nom_alumno'],
                    'last_name'  => trim(($m['ape_paterno'] ?? '') . ' ' . ($m['ape_materno'] ?? '')),
                    'courses'    => [],
                ];
            }

            if (!in_array($codigo, $grouped[$id]['courses'])) {
                $grouped[$id]['courses'][] = $codigo;
            }
        }

        // 5) Determinar máximo de cursos para armar columnas dinámicas
        $max = collect($grouped)->max(fn($a) => count($a['courses'])) ?? 0;

        $rows = collect();
        foreach ($grouped as $alumno) {
            $row = [
                'first_name' => $alumno['first_name'],
                'last_name'  => $alumno['last_name'],
            ];
            for ($i = 1; $i <= $max; $i++) {
                $row["course{$i}"] = $alumno['courses'][$i - 1] ?? '';
            }
            $rows->push($row);
        }

        return $rows;
    }

    private function key(?string $programa, ?string $nombre, ?string $ciclo, ?string $seccion): string
    {
        return implode('|', [
            $this->norm($programa),
            $this->norm($nombre),
            $this->norm($ciclo),
            $this->norm($seccion),
        ]);
    }

    private function norm(?string $s): string
    {
        $s = $s ?? '';
        $s = Str::ascii($s);
        $s = strtolower(trim($s));
        $s = preg_replace('/\s+/', ' ', $s);
        return $s;
    }

    private function normCiclo($ciclo): string
    {
        // te aseguras que sea comparable como número en ambos casos
        if ($ciclo === null || $ciclo === '') return '';
        return (string) intval($ciclo);
    }

    private function normSeccionNumber($seccion): string
    {
        // la de matriculados ya viene como número (ej. "1", "2"), normalízala
        if ($seccion === null || $seccion === '') return '';
        return (string) intval($seccion);
    }

    private function seccionToNumber(?string $seccion): string
    {
        if ($seccion === null) return '';
        $s = strtoupper(trim($seccion));

        // Si ya viene como número, lo regresamos normalizado
        if (ctype_digit($s)) return (string) intval($s);

        $map = [
            'A' => '1',
            'B' => '2',
            'C' => '3',
            'D' => '4',
            // amplía si necesitas más
        ];

        return $map[$s] ?? ''; // si no está en el mapa, no matamos el proceso
    }
}
