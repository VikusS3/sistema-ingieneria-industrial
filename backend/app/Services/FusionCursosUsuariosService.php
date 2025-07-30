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

        // 3) Mapear usuarios por nombre completo normalizado
        $mapUsuarios = [];
        foreach ($usuarios as $u) {
            $key = $this->key($u['firstname'] ?? $u[1] ?? '', $u['lastname'] ?? $u[2] ?? '');
            $mapUsuarios[$key] = [
                'username' => $u['username'] ?? $u[0] ?? '',
                'password' => $u['password'] ?? $u[3] ?? '',
            ];
        }

        // 4) Fusionar
        $fusion = collect();
        foreach ($cursos as $c) {
            $key = $this->key($c['first_name'] ?? $c[0] ?? '', $c['last_name'] ?? $c[1] ?? '');
            if (isset($mapUsuarios[$key])) {
                $fusion->push(array_merge(
                    [
                        'username' => $mapUsuarios[$key]['username'],
                        'password' => $mapUsuarios[$key]['password'],
                    ],
                    [
                        'first_name' => $c['first_name'] ?? $c[0] ?? '',
                        'last_name'  => $c['last_name'] ?? $c[1] ?? '',
                        'course1'    => $c['course1'] ?? $c[2] ?? '',
                        'course2'    => $c['course2'] ?? $c[3] ?? '',
                        'course3'    => $c['course3'] ?? $c[4] ?? '',
                        'course4'    => $c['course4'] ?? $c[5] ?? '',
                    ]
                ));
            }
        }

        return $fusion;
    }

    private function key(string $first, string $last): string
    {
        // Normaliza para evitar errores por tildes o mayúsculas
        $full = trim($first . ' ' . $last);
        $full = Str::ascii($full);
        $full = strtolower(preg_replace('/\s+/', ' ', $full));
        return $full;
    }
}
