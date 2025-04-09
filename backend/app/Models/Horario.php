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
        'link_meet',
        'dia',
        'id_aula',
        'id_curso',
        'id_docente',
        'id_semestre',
        'estado',
        'modalidad',
    ];

    //relaciones con el modelo aula, docente, semestre y curso
    public function aula()
    {
        return $this->belongsTo(Aula::class, 'id_aula', 'id_aula');
    }

    public function docente()
    {
        return $this->belongsTo(Docente::class, 'id_docente', 'id_docente');
    }

    public function semestre()
    {
        return $this->belongsTo(Semestre::class, 'id_semestre', 'id_semestre');
    }

    public function curso()
    {
        return $this->belongsTo(Curso::class, 'id_curso', 'id_curso');
    }

    public function registroHorario()
    {
        return $this->hasMany(RegistroHorario::class, 'id_horario', 'id_horario');
    }
}
