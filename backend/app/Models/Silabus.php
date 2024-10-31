<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Silabus extends Model
{

    use HasFactory;

    protected $table = 'silabus';

    protected $primaryKey = 'id_silabus';

    protected $fillable = [
        'id_docente',
        'id_semestre',
        'id_programa',
        'id_curso',
        'pdf_path', // Cambia esto de 'pdf' a 'pdf_path'
        'entregado',
    ];

    //relaciones con otras tablas
    public function docente()
    {
        return $this->belongsTo(Docente::class, 'id_docente', 'id_docente');
    }

    public function programa()
    {
        return $this->belongsTo(Programa::class, 'id_programa', 'id_programa');
    }

    public function curso()
    {
        return $this->belongsTo(Curso::class, 'id_curso', 'id_curso');
    }

    public function semestre()
    {
        return $this->belongsTo(Semestre::class, 'id_semestre', 'id_semestre');
    }
}
