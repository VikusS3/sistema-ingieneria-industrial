<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Asistencia extends Model
{
    protected $table = 'asistencias';

    protected $fillable = [
        'id_horario',
        'cod_alumno',
        'semana',
        'asistio',
        'observacion',
    ];

    public function horario()
    {
        return $this->belongsTo(Horario::class, 'id_horario');
    }

    public function alumno()
    {
        return $this->belongsTo(AlumnosMat::class, 'cod_alumno', 'cod_alumno');
    }
}
