<?php

use App\Models\Sustentaciones;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view(
        '/reportes/sustentaciones',
        [
            'title' => 'Reporte de sustentaciones',
            'date'  => now()->format('d-m-Y'),
            'sustentaciones' => Sustentaciones::with('jurado_presidente', 'jurado_examinador_1', 'jurado_examinador_2', 'asesor')->get()
        ]
    );
});
