<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Notas extends Model
{
    protected $table = 'notas';

    protected $fillable = [
        'cod_alumno',
        'id_horario',
        'nota1',
        'nota2',
        'nota3',
        'promedio',
        'promedio_letras',
    ];

    public function horario()
    {
        return $this->belongsTo(Horario::class, 'id_horario', 'id_horario');
    }
}
