<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Aula extends Model
{
    use HasFactory;

    protected $table = 'aulas';

    protected $primaryKey = 'id_aula';

    protected $fillable = [
        'nombre',
        'capacidad',
    ];
}
