<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pregunta extends Model
{
    protected $table = 'preguntas';

    protected $fillable = [
        'formulario_id',
        'pregunta',
        'tipo_pregunta',
        'opciones',
        'orden',
    ];

    protected $casts = [
        'opciones' => 'array',  // Esto asegura que 'opciones' se maneje como un arreglo JSON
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
