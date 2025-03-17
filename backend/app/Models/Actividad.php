<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Actividad extends Model
{

    use HasFactory;

    protected $table = 'actividades';

    protected $fillable = [
        'nombre_empleado',
        'descripcion',
        'fecha_actividad',
        'evidencia_pdf',
        'evidencia_imagen',
        'evidencia_enlace',
        'tipo_actividad',
        'estado',
        'responsable_supervision',
        'observaciones'

    ];
}
