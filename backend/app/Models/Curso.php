<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Curso extends Model
{
    use HasFactory;

    protected $table = 'cursos';

    protected $primaryKey = 'id_curso';

    protected $fillable = [
        'nombre',
        'ciclo',
        'seccion',
        'creditaje',
        'dias',
        'id_programa',
        'id_delegado',
    ];
}
