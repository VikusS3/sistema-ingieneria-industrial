<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SeguimientoDocente extends Model
{

    use HasFactory;

    protected $table = 'seguimiento_docente';

    protected $primaryKey = 'id_seguimiento';

    protected $fillable = [
        'id_docente',
        'id_curso',
        'clases',
    ];

    protected $casts = [
        'clases' => 'array',
    ];

    public function docente()
    {
        return $this->belongsTo(Docente::class, 'id_docente', 'id_docente');
    }

    public function curso()
    {
        return $this->belongsTo(Curso::class, 'id_curso', 'id_curso');
    }
}
