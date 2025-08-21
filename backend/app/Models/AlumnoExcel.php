<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AlumnoExcel extends Model
{
    use HasFactory;

    protected $table = 'alumnos_excel';

    protected $fillable = [
        'cod_alumno',
        'ape_paterno',
        'ape_materno',
        'nom_alumno',
        'cod_plan',
        'cod_especialidad',
        'ppd_hist',
        'anio_ingreso',
        'cod_sem_ult_mat',
        'cod_maestria'
    ];
}
