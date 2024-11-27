<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Docente extends Model
{
    use HasFactory;

    protected $table = 'docentes';

    protected $primaryKey = 'id_docente';

    protected $fillable = [
        'nombre',
        'apellido',
        'biografia',
        'dni',
        'grado_academico',
        'telefono',
        'cumpleanios',
        'email',
        'contrato',
        'estado'
    ];
}
