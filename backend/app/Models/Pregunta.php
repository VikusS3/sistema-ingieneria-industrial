<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pregunta extends Model
{
    protected $table = 'preguntas';

    protected $fillable = [
        'formulario_id',
        'texto_pregunta',
        'tipo_pregunta',
        'opciones',
        'orden',
    ];

    public function formulario()
    {
        return $this->belongsTo(Formulario::class, 'formulario_id');
    }

    public function respuestas()
    {
        return $this->hasMany(RespuestaDetalle::class, 'pregunta_id');
    }
}
