<?php

use App\Http\Controllers\AulaController;
use App\Http\Controllers\CursoController;
use App\Http\Controllers\DelegadoController;
use App\Http\Controllers\DocenteController;
use App\Http\Controllers\HorarioController;
use App\Http\Controllers\ProgramaController;
use App\Http\Controllers\SemestreController;
use App\Http\Controllers\UsuarioController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::apiResource('programas', ProgramaController::class);
Route::apiResource('delegados', DelegadoController::class);
Route::apiResource('docentes', DocenteController::class);
Route::apiResource('aulas', AulaController::class);
Route::apiResource('semestres', SemestreController::class);
Route::apiResource('cursos', CursoController::class);
Route::apiResource('horarios', HorarioController::class);
Route::apiResource('usuarios', UsuarioController::class);
Route::post('login', [UsuarioController::class, 'login']);

Route::get('horario/{dia?}', [HorarioController::class, 'showHorarioPublic']);
