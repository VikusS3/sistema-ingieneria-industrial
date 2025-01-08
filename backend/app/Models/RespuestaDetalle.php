<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RespuestaDetalle extends Model
{
    protected $table = 'respuestas_detalle';
    protected $fillable = ['respuesta_id', 'pregunta_id', 'respuesta'];

    public function pregunta()
    {
        return $this->belongsTo(Pregunta::class, 'pregunta_id');
    }

    public function respuesta()
    {
        return $this->belongsTo(Respuesta::class, 'respuesta_id');
    }
}
