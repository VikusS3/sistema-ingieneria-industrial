<?php

namespace App\Exports;

use App\Models\Curso;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class CursosExport implements FromCollection, WithHeadings
{
    /**
     * @return \Illuminate\Support\Collection
     */

    // [] obtener el código del curso basado en:
    // código del programa (maestría), iniciales del nombre del curso (sin artículos),
    // ciclo, sección, año y semestre actual

    public function collection()
    {
        $anio = date('Y');
        $semestre = 2; // cambiar a 1 o 2 según sea necesario

        $cursos = Curso::with(['programa', 'delegado'])->get();

        return $cursos->map(function ($curso) use ($anio, $semestre) {
            // Código del programa (ej: MSCM)
            $programaCodigo = strtoupper($curso->programa->codigo ?? 'SINPROG');

            // Nombre del curso limpio (sin artículos)
            $cursoNombre = $this->normalizarNombre($curso->nombre ?? '');

            // Iniciales del nombre del curso
            $inicialesCurso = strtoupper(collect(explode(' ', $cursoNombre))->map(function ($word) {
                return mb_substr($word, 0, 1);
            })->implode(''));

            // Ciclo y sección
            $ciclo = $curso->ciclo ?? '';
            $seccion = $curso->seccion ?? '';

            // Código final
            $codigoCurso = "{$programaCodigo}-{$inicialesCurso}-{$ciclo}{$seccion}-{$anio}-{$semestre}";

            return [
                'programa' => $curso->programa->nombre ?? '',
                'nombre' => $curso->nombre,
                'ciclo' => $ciclo,
                'seccion' => $seccion,
                'codigo_generado' => $codigoCurso,
            ];
        });
    }

    public function headings(): array
    {
        return [
            'Programa',
            'Nombre',
            'Ciclo',
            'Sección',
            'Código Generado',
        ];
    }

    /**
     * Elimina artículos innecesarios del nombre del curso para generar iniciales.
     */
    private function normalizarNombre(string $nombre): string
    {
        $articulos = ['DE', 'DEL', 'DE LA', 'DE LOS', 'DE LAS', 'LA', 'EL', 'LOS', 'LAS', 'EN', 'EL', 'LA', 'LOS', 'LAS', 'A', 'E', 'I', 'O', 'U', 'Y'];
        $words = explode(' ', strtoupper($nombre));

        $filtered = array_filter($words, function ($word) use ($articulos) {
            return !in_array($word, $articulos);
        });

        return implode(' ', $filtered);
    }
}
