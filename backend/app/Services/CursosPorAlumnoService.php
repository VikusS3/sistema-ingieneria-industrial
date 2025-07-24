<?php

namespace App\Services;

use App\Imports\MatriculadosImport;
use App\Imports\CursosCodigosImport;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Facades\Excel;

class CursosPorAlumnoService
{
    public function generar(UploadedFile $matFile, UploadedFile $curFile, string $maestria): Collection
    {
        // 1) Importar matriculados
        $matImport = new MatriculadosImport($maestria);
        Excel::import($matImport, $matFile);
        $matriculados = $matImport->rows;

        // 2) Importar cursos
        $curImport = new CursosCodigosImport();
        Excel::import($curImport, $curFile);
        $cursos = $curImport->rows;

        // 3) Construir mapa
        $map = [];
        foreach ($cursos as $c) {
            $key = $this->key(
                $c['programa'],
                $c['nombre'],
                $this->normCiclo($c['ciclo']),
                $this->seccionToNumber($c['seccion'])
            );
            $map[$key] = $c['codigo_generado'];
        }

        // Log: sample de keys del mapa
        $this->logMapSample($map);

        // 4) Agrupar por alumno con tracking de errores
        $grouped = [];
        $ok = 0;
        $fail = 0;

        foreach ($matriculados as $m) {
            $id     = $m['cod_alumno'];
            $ciclo  = $this->normCiclo($m['num_ciclo_ano_asig']);
            $secNum = $this->normSeccionNumber($m['cod_seccion']);

            $key = $this->key(
                $m['maestria'],
                $m['des_asignatura'],
                $ciclo,
                $secNum
            );

            $codigo  = $map[$key] ?? 'SIN_CODIGO';

            if ($codigo === 'SIN_CODIGO') {
                $fail++;
                Log::warning('SIN_CODIGO - No se encontró coincidencia', [
                    'alumno'        => $id,
                    'first_name'    => $m['nom_alumno'],
                    'last_name'     => trim(($m['ape_paterno'] ?? '') . ' ' . ($m['ape_materno'] ?? '')),
                    'maestria'      => $m['maestria'],
                    'curso'         => $m['des_asignatura'],
                    'ciclo_m'       => $m['num_ciclo_ano_asig'],
                    'ciclo_norm'    => $ciclo,
                    'seccion_m'     => $m['cod_seccion'],
                    'seccion_norm'  => $secNum,
                    'key_generada'  => $key,
                ]);
            } else {
                $ok++;
            }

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

        Log::info('RESUMEN MAPEOS', [
            'total_alumnos'   => count($grouped),
            'total_registros' => count($matriculados),
            'coincidencias'   => $ok,
            'sin_codigo'      => $fail,
        ]);

        // 5) Armado dinámico de columnas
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
        $c = intval($ciclo);
        return (string) ($c === 0 ? 1 : $c); // 0 -> 1 (selectivo)
    }

    private function normSeccionNumber($seccion): string
    {
        return $this->seccionToNumber((string) $seccion);
    }

    private function seccionToNumber(?string $seccion): string
    {
        if ($seccion === null) return '';
        $s = strtoupper(trim($seccion));

        if (ctype_digit($s)) return (string) intval($s);

        $map = [
            'A' => '1',
            'B' => '2',
            'C' => '3',
            'D' => '4',
            'E' => '5',
        ];

        return $map[$s] ?? '';
    }

    private function logMapSample(array $map): void
    {
        $sample = array_slice($map, 0, 5, true);
        Log::info('SAMPLE MAP KEYS (programa|curso|ciclo|seccion) => codigo_generado', $sample);
    }
}
