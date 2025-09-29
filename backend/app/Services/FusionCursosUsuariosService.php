<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Facades\Excel;
use App\Imports\GenericImport;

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
                    'username' => $u['username'] ?? $u[0] ?? '',
                    'password' => $u['password'] ?? $u[3] ?? '',
                ];
            }
        }

        // 4) Fusionar
        $fusion = collect();
        foreach ($cursos as $c) {
            $tokensCurso = $this->normalizeTokens(
                $c['firstname'] ?? $c[0] ?? '',
                $c['lastname'] ?? $c[1] ?? ''
            );

            $match = $this->findUserMatch($tokensCurso, $mapUsuarios);

            if ($match) {
                $fusion->push(array_merge(
                    $match,
                    [
                        'firstname' => $c['firstname'] ?? $c[0] ?? '',
                        'lastname'  => $c['lastname'] ?? $c[1] ?? '',
                        'course1'   => $c['course1'] ?? $c[2] ?? '',
                        'course2'   => $c['course2'] ?? $c[3] ?? '',
                        'course3'   => $c['course3'] ?? $c[4] ?? '',
                        'course4'   => $c['course4'] ?? $c[5] ?? '',
                    ]
                ));
            }
        }

        return $fusion;
    }

    private function normalizeTokens(string $first, string $last): array
    {
        $full = trim($first . ' ' . $last);
        $full = Str::ascii($full); // quitar tildes
        $full = strtolower(preg_replace('/\s+/', ' ', $full));
        $tokens = explode(' ', $full);
        return array_values(array_filter($tokens)); // elimina vacíos
    }

    private function findUserMatch(array $tokensCurso, array $mapUsuarios): ?array
    {
        foreach ($mapUsuarios as $tokensUserStr => $userData) {
            $tokensUser = explode('|', $tokensUserStr);

            // Coincidencia exacta de conjuntos (independiente del orden)
            if (empty(array_diff($tokensCurso, $tokensUser)) && empty(array_diff($tokensUser, $tokensCurso))) {
                return $userData;
            }

            // Coincidencia parcial (cuando uno tiene menos palabras pero todas coinciden)
            if (count(array_intersect($tokensCurso, $tokensUser)) >= min(count($tokensCurso), count($tokensUser))) {
                return $userData;
            }
        }
        return null;
    }
}
