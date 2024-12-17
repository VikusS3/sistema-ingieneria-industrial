<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable; // Cambia esta línea
use Laravel\Sanctum\HasApiTokens; // Asegúrate de que este trait esté incluido

class Usuario extends Authenticatable // Asegúrate de extender Authenticatable
{
    use HasFactory, HasApiTokens; // Incluye el trait HasApiTokens si usas Sanctum

    protected $table = 'usuarios'; // Asegúrate de que el nombre de la tabla sea correcto

    protected $primaryKey = 'id_usuario'; // Asegúrate de que el nombre de la clave primaria sea correcto
    protected $fillable = [
        'nombre',
        'apellido',
        'correo',
        'dni',
        'estado',
        'rol'
    ];

    public function docente()
    {
        return $this->hasOne(Docente::class, 'id_usuario', 'id_usuario');
    }

    public function tokens()
    {
        return $this->morphMany(\Laravel\Sanctum\PersonalAccessToken::class, 'tokenable');
    }
}
