<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Sustentaciones extends Model
{
    use HasFactory;

    protected $table = 'sustentaciones';

    protected $primaryKey = 'id_sustentacion';

    protected $fillable = [
        'nombre_sustentador',
        'grado_sustentar',
        'mencion',
        'nombre_tesis',
        'jurado_presidente',
        'jurado_examinador_1',
        'jurado_examinador_2',
        'asesor',
        'dia',
        'hora',
        'lugar',
        'estado'
    ];

    //relaciones con la tabla docente
    public function jurado_presidente()
    {
        return $this->belongsTo(Docente::class, 'jurado_presidente', 'id_docente');
    }

    public function jurado_examinador_1()
    {
        return $this->belongsTo(Docente::class, 'jurado_examinador_1', 'id_docente');
    }

    public function jurado_examinador_2()
    {
        return $this->belongsTo(Docente::class, 'jurado_examinador_2', 'id_docente');
    }

    public function asesor()
    {
        return $this->belongsTo(Docente::class, 'asesor', 'id_docente');
    }
}
