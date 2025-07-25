## POSIBLE CODIGO PARA CursoPorAlumnoService:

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

        // 3) Construir mapas
        $mapFull   = []; // programa|nombre|ciclo|seccion -> codigo
        $mapByName = []; // programa|nombre|ciclo          -> codigo (para GE)
        foreach ($cursos as $c) {
            $fullKey = $this->key(
                $c['programa'],
                $c['nombre'],
                $this->normCiclo($c['ciclo'], null),
                $this->seccionToNumber($c['seccion'])
            );
            $mapFull[$fullKey] = $c['codigo_generado'];

            $byNameKey = $this->keyByName($c['programa'], $c['nombre']);
            // si hay duplicados por nombre, conserva el primero o sobreescribe; decide tu estrategia
            $mapByName[$byNameKey] = $c['codigo_generado'];
        }

        // Logs de sample
        $this->logMapSample($mapFull, $mapByName);
        $this->logMatriculadosSample($matriculados);

        // 4) Agrupar por alumno
        $grouped = [];
        $ok = 0;
        $fail = 0;

        foreach ($matriculados as $m) {
            $id        = $m['cod_alumno'];
            $isGE      = strtoupper((string)($m['cod_grupo'] ?? '')) === 'GE';
            $cicloNorm = $this->normCiclo($m['num_ciclo_ano_asig'], $m['cod_grupo']);
            $secNorm   = $this->normSeccionNumber($m['cod_seccion']);

            if ($isGE) {
                // **IGNORAR ciclo y sección**
                $key = $this->keyByName($m['maestria'], $m['des_asignatura']);
                $codigo = $mapByName[$key] ?? null;
            } else {
                // Match normal (usa todo)
                $key = $this->key($m['maestria'], $m['des_asignatura'], $cicloNorm, $secNorm);
                $codigo = $mapFull[$key] ?? null;
            }

            if (!$codigo) {
                $fail++;
                Log::warning('SIN_CODIGO - No se encontró coincidencia', [
                    'alumno'        => $id,
                    'first_name'    => $m['nom_alumno'],
                    'last_name'     => trim(($m['ape_paterno'] ?? '') . ' ' . ($m['ape_materno'] ?? '')),
                    'maestria'      => $m['maestria'],
                    'curso'         => $m['des_asignatura'],
                    'cod_grupo'     => $m['cod_grupo'],
                    'ciclo_m'       => $m['num_ciclo_ano_asig'],
                    'ciclo_norm'    => $cicloNorm,
                    'seccion_m'     => $m['cod_seccion'],
                    'seccion_norm'  => $secNorm,
                    'key_usada'     => $isGE ? $this->keyByName($m['maestria'], $m['des_asignatura'])
                                              : $this->key($m['maestria'], $m['des_asignatura'], $cicloNorm, $secNorm),
                    'modo'          => $isGE ? 'byName(GE)' : 'full',
                ]);
                $codigo = 'SIN_CODIGO';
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

        // 5) Armado dinámico
        $max = collect($grouped)->max(fn ($a) => count($a['courses'])) ?? 0;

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

    // ----------------- Helpers -----------------

    private function key(?string $programa, ?string $nombre, ?string $ciclo, ?string $seccion): string
    {
        return implode('|', [
            $this->norm($programa),
            $this->norm($nombre),
            $this->norm($ciclo),
            $this->norm($seccion),
        ]);
    }

    private function keyByName(?string $programa, ?string $nombre): string
    {
        return implode('|', [
            $this->norm($programa),
            $this->norm($nombre),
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

    /**
     * ciclo: si es 0 => 1. Si cod_grupo = GE y ciclo=0 => 1 (regla selectivos)
     */
    private function normCiclo($ciclo, ?string $codGrupo = null): string
    {
        $c = intval($ciclo);

        if (strtoupper((string)$codGrupo) === 'GE' && $c === 0) {
            return '1';
        }

        return (string) ($c === 0 ? 1 : $c);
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

    private function logMapSample(array $mapFull, array $mapByName): void
    {
        Log::info('SAMPLE MAP FULL KEYS (prog|curso|ciclo|seccion) => codigo', array_slice($mapFull, 0, 5, true));
        Log::info('SAMPLE MAP NAME KEYS (prog|curso) => codigo', array_slice($mapByName, 0, 5, true));
    }

    private function logMatriculadosSample(Collection $matriculados): void
    {
        $sample = $matriculados->take(5)->map(function ($m) {
            $isGE      = strtoupper((string)($m['cod_grupo'] ?? '')) === 'GE';
            $cicloNorm = $this->normCiclo($m['num_ciclo_ano_asig'], $m['cod_grupo']);
            $secNorm   = $this->normSeccionNumber($m['cod_seccion']);
            return $isGE
                ? $this->keyByName($m['maestria'], $m['des_asignatura'])
                : $this->key($m['maestria'], $m['des_asignatura'], $cicloNorm, $secNorm);
        })->toArray();

        Log::info('SAMPLE MAT KEYS generadas (las GE usan prog|curso)', $sample);
    }
}
