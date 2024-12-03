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
        'id_usuario',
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

    // En el modelo Docente
    public function horarios()
    {
        return $this->hasMany(Horario::class, 'id_docente', 'id_docente');
    }

    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'id_usuario', 'id_usuario');
    }
}
