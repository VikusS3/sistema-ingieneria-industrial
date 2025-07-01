<?php

namespace App\Data;

class EncuestaPreguntas
{
    public static function getPreguntas(): array
    {
        return [
            // Preguntas de Evaluación Docente
            'motivacion' => '¿Motiva el interés de por el curso?',
            'claridad' => '¿Transmite con claridad los contenidos del curso?',
            'metodos' => '¿Utiliza métodos de enseñanza adecuados para la modalidad presencial?',
            'actitud' => '¿Mantiene una actitud profesional y respetuosa hacia los estudiantes?',

            // Preguntas de Evaluación del Curso
            'objetivos' => '¿El contenido del curso ha cumplido con los objetivos propuestos?',
            'material' => '¿El material didáctico (virtual/físico) ha sido útil para su aprendizaje o desempeño laboral?',
            'expectativas' => '¿El curso ha satisfecho sus expectativas de aprendizaje?',
            'novedad' => '¿El curso le proporcionó información nueva y relevante?',
        ];
    }
}
