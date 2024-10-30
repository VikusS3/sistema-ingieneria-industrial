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
}
