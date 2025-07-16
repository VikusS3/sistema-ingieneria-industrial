<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Facultades extends Model
{
    protected $table = 'facultades';
    protected $fillable = [
        'unidad_posgrado',
        'vacantes_posgrado',
        'postulantes_posgrado',
    ];
}
