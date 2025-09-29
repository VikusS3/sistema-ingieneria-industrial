<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Facades\Excel;
use App\Imports\GenericImport;
use App\Exports\GenericExport;

class FusionCursosUsuariosService
{
    public function generar(UploadedFile $cursosFile, UploadedFile $usuariosFile): Collection
    {
        // 1) Importar cursos
        $cursos = Excel::toCollection(new GenericImport, $cursosFile)->first();

        // 2) Importar usuarios
        $usuarios = Excel::toCollection(new GenericImport, $usuariosFile)->first();

        // 3) Mapear usuarios con tokens normalizados
        $mapUsuarios = [];
        foreach ($usuarios as $u) {
            $tokens = $this->normalizeTokens(
                $u['firstname'] ?? $u[1] ?? '',
                $u['lastname'] ?? $u[2] ?? ''
            );
            if (!empty($tokens)) {
                $mapUsuarios[implode('|', $tokens)] = [
                    'username'   => $u['username'] ?? $u[0] ?? '',
                    'password'   => $u['password'] ?? $u[3] ?? '',
                    'raw_first'  => $u['firstname'] ?? $u[1] ?? '',
                    'raw_last'   => $u['lastname'] ?? $u[2] ?? '',
                ];
            }
        }

        // 4) Fusionar y detectar no coincidencias
        $fusion   = collect();
        $noMatch  = collect();
        $auditoria = collect();

        foreach ($cursos as $c) {
            $firstC = $c['firstname'] ?? $c[0] ?? '';
            $lastC  = $c['lastname'] ?? $c[1] ?? '';

            $tokensCurso = $this->normalizeTokens($firstC, $lastC);

            $best = $this->findUserMatch($tokensCurso, $mapUsuarios);

            if ($best) {
                // 👉 Excel final limpio
                $fusion->push(array_merge(
                    [
                        'username' => $best['entry']['username'],
                        'password' => $best['entry']['password'],
                    ],
                    $this->rowCoursesFrom($c)
                ));

                // 👉 Auditoría separada
                $auditoria->push([
                    'firstname'  => $firstC,
                    'lastname'   => $lastC,
                    'matched_to' => $best['entry']['raw_first'] . ' ' . $best['entry']['raw_last'],
                    'confidence' => round($best['score'], 2),
                    'match_type' => 'fuzzy_auto',
                ]);
            } else {
                $noMatch->push($this->rowCoursesFrom($c));
            }
        }

        // 5) Exportar los que no hicieron match
        if ($noMatch->isNotEmpty()) {
            Excel::store(new GenericExport($noMatch), 'no_match.xlsx', 'local');
        }

        // 6) Exportar auditoría
        if ($auditoria->isNotEmpty()) {
            Excel::store(new GenericExport($auditoria), 'fusion_auditoria.xlsx', 'local');
        }

        return $fusion;
    }

    private function normalizeTokens(string $first, string $last): array
    {
        $full = trim($first . ' ' . $last);

        // Decodificar entidades HTML (&eacute; -> é, &ntilde; -> ñ, etc.)
        $full = html_entity_decode($full, ENT_QUOTES | ENT_HTML5, 'UTF-8');

        // Eliminar caracteres basura (; , tabuladores, etc.)
        $full = preg_replace('/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]/u', ' ', $full);

        // Normalizar tildes y ñ
        $full = Str::ascii($full);

        // Minúsculas + limpiar espacios
        $full = strtolower(preg_replace('/\s+/', ' ', $full));

        $tokens = explode(' ', trim($full));
        return array_values(array_filter($tokens));
    }

    private function findUserMatch(array $tokensCurso, array $mapUsuarios): ?array
    {
        $bestScore = 0;
        $bestUser = null;

        foreach ($mapUsuarios as $tokensUserStr => $userData) {
            $tokensUser = explode('|', $tokensUserStr);

            $intersect = count(array_intersect($tokensCurso, $tokensUser));
            $union     = max(count($tokensCurso), count($tokensUser));

            $score = $union > 0 ? ($intersect / $union) * 100 : 0;

            if ($score > $bestScore) {
                $bestScore = $score;
                $bestUser = $userData;
            }
        }

        if ($bestUser && $bestScore >= 70) {
            return [
                'entry' => $bestUser,
                'score' => $bestScore,
            ];
        }

        return null;
    }

    private function rowCoursesFrom($c): array
    {
        return [
            'firstname' => $c['firstname'] ?? $c[0] ?? '',
            'lastname'  => $c['lastname'] ?? $c[1] ?? '',
            'course1'   => $c['course1'] ?? $c[2] ?? '',
            'course2'   => $c['course2'] ?? $c[3] ?? '',
            'course3'   => $c['course3'] ?? $c[4] ?? '',
            'course4'   => $c['course4'] ?? $c[5] ?? '',
        ];
    }
}
