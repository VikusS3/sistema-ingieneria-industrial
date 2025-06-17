<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Encuesta extends Model
{
    use HasFactory;

    protected $table = 'encuestas';

    protected $fillable = [
        'marca_temporal',
        'programa',
        'ciclo',
        'curso_docente',
        'motivacion',
        'claridad',
        'metodos',
        'actitud',
        'objetivos',
        'material',
        'expectativas',
        'novedad',
        'soporte',
        'comunicacion',
        'tramites',
        'respuesta',
        'sugerencia',
    ];
}
