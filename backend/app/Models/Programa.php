<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Programa extends Model
{
    use HasFactory;

    //esto es para que no busque la tabla con el nombre en plural
    protected $table = 'programas';

    //esto es para que no busque el id como primary key
    protected $primaryKey = 'id_programa';

    protected $fillable = [
        'codigo',
        'nombre',
        'descripcion'
    ];
}
