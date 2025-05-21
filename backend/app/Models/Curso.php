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
        'id_programa',
        'id_delegado',
    ];

    //relacion con el modelo programa y delegado
    public function programa()
    {
        return $this->belongsTo(Programa::class, 'id_programa', 'id_programa');
    }

    public function delegado()
    {
        return $this->belongsTo(Delegado::class, 'id_delegado', 'id_delegado');
    }

    public function horarios()
    {
        return $this->hasMany(Horario::class, 'id_curso', 'id_curso');
    }
}
