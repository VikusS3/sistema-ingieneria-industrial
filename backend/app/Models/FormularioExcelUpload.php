<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FormularioExcelUpload extends Model
{
    protected $fillable = ['formulario_id', 'archivo_nombre', 'archivo_path'];

    public function formulario()
    {
        return $this->belongsTo(Formulario::class);
    }
}
