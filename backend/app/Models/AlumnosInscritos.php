<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AlumnosInscritos extends Model
{
    use HasFactory;

    protected $table = 'alumnos_inscritos';

    protected $fillable = [
        'nro',
        'facultad',
        'programa',
        'codigo_postulante',
        'apellido_paterno',
        'apellido_materno',
        'nombres',
        'nro_documento',
        'nro_secuencia',
        'telefono_fijo',
        'telefono_celular',
        'correo_electronico',
        'fecha_nacimiento',
        'pais',
        'sexo',
        'estado_civil',
        'domicilio',
        'bachiller',
        'universidad_bachiller',
        'año_bachiller',
        'magister',
        'universidad_magister',
        'año_magister',
        'centro_laboral',
        'cargo_actual',
        'año_cargo',
        'fecha_hora_inscripcion',
        'ap_casada',
        'semestre',
        'discapacidad',
        'tipo_discapacidad',
    ];
}
