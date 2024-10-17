<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Horario extends Model
{
    use HasFactory;

    protected $table = 'horarios';

    protected $primaryKey = 'id_horario';

    protected $fillable = [
        'hora_inicio',
        'hora_fin',
        'dia',
        'id_aula',
        'id_curso',
        'id_docente',
        'id_semestre',
        'estado',
        'modalidad',
    ];
}
