<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Respuesta extends Model
{
    protected $table = 'respuestas';
    protected $fillable = ['formulario_id', 'nombre_encuestado', 'correo_encuestado'];

    public function formulario()
    {
        return $this->belongsTo(Formulario::class, 'formulario_id');
    }

    public function respuestas()
    {
        return $this->hasMany(RespuestaDetalle::class, 'respuesta_id');
    }
}
