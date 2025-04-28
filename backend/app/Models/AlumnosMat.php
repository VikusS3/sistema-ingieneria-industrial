<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class AlumnosMat extends Model
{
    use HasFactory;
    protected $table = 'alumnos_mat';
    protected $fillable = [
        'cod_alumno',
        'ape_paterno',
        'ape_materno',
        'nom_alumno',
        'anio_ingreso',
        'cod_semestre',
        'cod_plan',
        'cod_especialidad',
        'cod_asignatura',
        'cod_seccion',
        'num_ciclo_ano_asig',
        'cod_grupo',
        'cod_aula',
        'cod_maestria',
        'des_asignatura',
        'num_creditaje',
        'mod_user',
        'mod_fecha',
        'rep_plan_actual',
        'sede_alumno',
        'rep_x_equiv',
        'coe_alumno',
        'count'
    ];
}
