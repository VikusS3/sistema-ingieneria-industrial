<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Delegado extends Model
{
    use HasFactory;

    protected $table = 'delegados';

    protected $primaryKey = 'id_delegado';

    protected $fillable = [
        'nombre',
        'dni',
        'telefono',
        'semestre',
        'email',
        'estado',
    ];

    public function cursos()
    {
        return $this->hasMany(Curso::class, 'id_delegado', 'id_delegado');
    }
}
