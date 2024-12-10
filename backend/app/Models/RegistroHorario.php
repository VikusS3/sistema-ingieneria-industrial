<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RegistroHorario extends Model
{
    use HasFactory;

    protected $table = 'registro_horarios';

    protected $primaryKey = 'id_registro';

    protected $fillable = [
        'id_horario',
        'estado',
        'hora_entrada',
        'hora_salida',
        'fecha_registro',
        'semana',
        'justificacion',
    ];

    public function horario()
    {
        return $this->belongsTo(Horario::class, 'id_horario', 'id_horario');
    }
}
