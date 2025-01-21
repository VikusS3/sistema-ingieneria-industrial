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
        'pregunta_padre_id',
        'condiciones_visibilidad',
    ];

    protected $casts = [
        'opciones' => 'array',  // Esto asegura que 'opciones' se maneje como un arreglo JSON
        'condiciones_visibilidad' => 'array',  // Esto asegura que 'condiciones_visibilidad' se maneje como un arreglo JSON
    ];

    public function formulario()
    {
        return $this->belongsTo(Formulario::class, 'formulario_id');
    }

    public function respuestas()
    {
        return $this->hasMany(RespuestaDetalle::class, 'pregunta_id');
    }

    /**
     * Relación con la pregunta padre.
     */
    public function preguntaPadre()
    {
        return $this->belongsTo(Pregunta::class, 'pregunta_padre_id');
    }

    /**
     * Relación con las preguntas hijas.
     */
    public function preguntasHijas()
    {
        return $this->hasMany(Pregunta::class, 'pregunta_padre_id');
    }
}
