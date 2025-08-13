<?php

namespace App\Exports;

use App\Models\Curso;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class CursosExport implements FromCollection, WithHeadings
{
    protected $semestre;

    /**
     * @param int $semestre El semestre (1 o 2)
     */
    public function __construct($semestre)
    {
        $this->semestre = $semestre;
    }

    /**
     * @return \Illuminate\Support\Collection
     */

    // [] obtener el código del curso basado en:
    // código del programa (maestría), iniciales del nombre del curso (sin artículos),
    // ciclo, sección, año y semestre actual
    // Si el curso es Taller de Tesis I, Taller de Tesis II, Taller de Tesis III, Taller de Tesis IV -> Sera TTI, TTII, TTIII, TTIV

    public function collection()
    {
        $anio = date('Y');
        $semestre = $this->semestre; // Usar el semestre pasado como parámetro

        $cursos = Curso::with(['programa', 'delegado'])
            ->get()
            ->sortBy('programa.nombre');

        return $cursos->map(function ($curso) use ($anio, $semestre) {
            // Código del programa (ej: MSCM)
            $programaCodigo = strtoupper($curso->programa->codigo ?? 'SINPROG');

            // Verificar si es un taller de tesis y asignar abreviatura correspondiente
            $cursoNombre = $curso->nombre ?? '';
            $abreviaturasTesis = [
                'Taller de Tesis I' => 'TTI',
                'Taller de tesis I' => 'TTI',
                'Taller de Tesis II' => 'TTII',
                'Taller de tesis II' => 'TTII',
                'Taller de Tesis III' => 'TTIII',
                'Taller de tesis III' => 'TTIII',
                'Taller de Tesis IV' => 'TTIV',
                'Taller de tesis IV' => 'TTIV'
            ];

            // Si el curso es un taller de tesis, usar la abreviatura correspondiente
            if (array_key_exists($cursoNombre, $abreviaturasTesis)) {
                $inicialesCurso = $abreviaturasTesis[$cursoNombre];
            } else {
                // Nombre del curso limpio (sin artículos)
                $cursoNombreLimpio = $this->normalizarNombre($cursoNombre);
                // Iniciales del nombre del curso
                $palabras = explode(' ', $cursoNombreLimpio);

                if (count($palabras) === 1 && strlen($palabras[0]) > 0) {
                    // Si es una sola palabra, tomar las dos primeras letras en mayúsculas
                    $inicialesCurso = strtoupper(substr($palabras[0], 0, 2));
                } else {
                    // Si son varias palabras, tomar la primera letra de cada palabra
                    $inicialesCurso = strtoupper(collect($palabras)->map(function ($word) {
                        return mb_substr($word, 0, 1);
                    })->implode(''));
                }
            }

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
