<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Formulario extends Model
{
    protected $table = 'formularios';
    protected $fillable = ['nombre', 'descripcion', 'creado_por', 'estado'];

    public function preguntas()
    {
        return $this->hasMany(Pregunta::class, 'formulario_id');
    }

    public function respuestas()
    {
        return $this->hasMany(Respuesta::class, 'formulario_id');
    }

    public function excelUploads()
    {
        return $this->hasMany(FormularioExcelUpload::class, 'formulario_id');
    }
}
