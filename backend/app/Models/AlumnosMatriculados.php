<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;


class AlumnosMatriculados extends Model
{
    use HasFactory;

    protected $table = 'alumnos_matriculados';

    protected $fillable = [
        'codigo_sm',
        'dni',
        'alumno',
        'programa',
        'semestre',
        'curso',
        'course1',
        'course2',
        'course3',
        'course4',
        'fecha_solicitud',
    ];
}
