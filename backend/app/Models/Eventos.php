<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Eventos extends Model
{
    use HasFactory;

    protected $table = 'eventos';

    protected $primaryKey = 'id_evento';

    protected $fillable = [
        'tipo',
        'nombre',
        'dia',
        'hora',
        'lugar',
        'ponentes',
        'detalles',
        'estado'
    ];
}
