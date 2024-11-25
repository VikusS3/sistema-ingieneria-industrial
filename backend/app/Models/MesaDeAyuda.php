<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MesaDeAyuda extends Model
{

    use HasFactory;

    protected $table = 'mesa_de_ayuda';

    protected $primaryKey = 'id_mesa_de_ayuda';

    protected $fillable = [
        'nombres_apellidos',
        'correo',
        'numero_celular',
        'codigo',
        'tipo_usuario',
        'tema',
        'descripcion',
        'prioridad',
        'fecha_hora_atencion',
        'atendido_por',
        'informacion_de_tecnico',
        'calificacion',
        'estado',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($mesaDeAyuda) {
            $mesaDeAyuda->codigo = str_pad(
                MesaDeAyuda::max('id_mesa_de_ayuda') + 1,
                6,
                '0',
                STR_PAD_LEFT
            );
        });
    }
}
