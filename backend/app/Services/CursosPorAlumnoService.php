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

        // 3) Construir mapa (programa|nombre|ciclo|seccionNum) => codigo
        $map = [];
        foreach ($cursos as $c) {
            $key = $this->key(
                $c['programa'],
                $c['nombre'],
                $this->normCiclo($c['ciclo'], null), // cursos no tienen cod_grupo
                $this->seccionToNumber($c['seccion'])
            );
            $map[$key] = $c['codigo_generado'];
        }

        // Logs de sample
        $this->logMapSample($map);
        $this->logMatriculadosSample($matriculados);

        // 4) Agrupar por alumno (con logs de fallos)
        $grouped = [];
        $ok = 0;
        $fail = 0;

        foreach ($matriculados as $m) {
            $id     = $m['cod_alumno'];
            $ciclo  = $this->normCiclo($m['num_ciclo_ano_asig'], $m['cod_grupo']);
            $secNum = $this->normSeccionNumber($m['cod_seccion']);

            $key = $this->key(
                $m['maestria'],
                $m['des_asignatura'],
                $ciclo,
                $secNum
            );

            $codigo = $map[$key] ?? null;

            // -------- Fallback opcional: si no encuentra, intenta ignorando ciclo y sección --------
            if (!$codigo) {
                $fallbackKey = $this->key($m['maestria'], $m['des_asignatura'], '', '');
                $codigo = $this->tryFallbackByName($fallbackKey, $map, $secNum);
            }
            // ---------------------------------------------------------------------------------------

            if (!$codigo) {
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
                    'cod_grupo'     => $m['cod_grupo'],
                    'key_generada'  => $key,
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

    // ----------------- Helpers -----------------

    private function normalizeText(string $text): string
    {
        $text = strtolower(trim($text));
        $text = str_replace(
            ['á', 'é', 'í', 'ó', 'ú', 'Á', 'É', 'Í', 'Ó', 'Ú'],
            ['a', 'e', 'i', 'o', 'u', 'a', 'e', 'i', 'o', 'u'],
            $text
        );
        $text = preg_replace('/\s+/', ' ', $text); // espacios dobles
        return $text;
    }

    private function key(string $programa, string $curso, string $ciclo, string $seccion): string
    {
        return $this->normalizeText($programa) . '|' .
            $this->normalizeText($curso)   . '|' .
            $ciclo . '|' .
            $seccion;
    }


    private function norm(?string $s): string
    {
        $s = $s ?? '';
        $s = Str::ascii($s);               // quita tildes
        $s = strtolower(trim($s));         // a minúsculas
        $s = preg_replace('/\s+/', ' ', $s); // colapsa espacios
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

    private function logMapSample(array $map): void
    {
        $sample = array_slice($map, 0, 5, true);
        Log::info('SAMPLE MAP KEYS (programa|curso|ciclo|seccion) => codigo_generado', $sample);
    }

    private function logMatriculadosSample(Collection $matriculados): void
    {
        $sample = $matriculados->take(5)->map(function ($m) {
            $cicloNorm = $this->normCiclo($m['num_ciclo_ano_asig'], $m['cod_grupo']);
            $secNorm   = $this->normSeccionNumber($m['cod_seccion']);
            return $this->key($m['maestria'], $m['des_asignatura'], $cicloNorm, $secNorm);
        })->toArray();

        Log::info('SAMPLE MAT KEYS (programa|curso|ciclo|seccion) generadas desde matriculados', $sample);
    }

    /**
     * Fallback opcional: intenta matchear por (programa|nombre) ignorando ciclo+seccion.
     * Úsalo con cuidado: si hay más de 1 coincidencia, devolver la primera puede no ser lo que quieres.
     */
    private function tryFallbackByName(string $fallbackKey, array $map, ?string $seccion = null): ?string
    {
        [$fProg, $fName] = explode('|', $fallbackKey);

        $matches = [];
        foreach ($map as $k => $codigo) {
            [$prog, $name, $ciclo, $sec] = explode('|', $k);
            if ($prog === $fProg && $name === $fName) {
                $matches[] = ['codigo' => $codigo, 'sec' => $sec];
            }
        }

        // si hay coincidencia única, devolver esa
        if (count($matches) === 1) {
            return $matches[0]['codigo'];
        }

        // si hay varias, intenta filtrar por sección
        if ($seccion) {
            foreach ($matches as $m) {
                if ($m['sec'] === $seccion) {
                    return $m['codigo'];
                }
            }
        }

        // sino, devuelve null
        return null;
    }
}
