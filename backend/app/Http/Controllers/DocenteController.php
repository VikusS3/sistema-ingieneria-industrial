<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Docente;
use Illuminate\Http\Request;

class DocenteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $docentes = Docente::all();
        return response()->json($docentes);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validateDate = $request->validate([
            'nombre' => 'required|max:100',
            'apellido' => 'required|max:100',
            'email' => 'required|max:255',
            'biografia' => 'required',
            'grado_academico' => 'required|max:20',
            'dni' => 'required|max:11',
            'telefono' => 'required|max:10',
            'cumpleanios' => 'required|date',
            'estado' => 'required|boolean',
        ]);

        $docentes = Docente::create($validateDate);
        if (!$docentes) {
            return response()->json('Error al crear el docente', 500);
        }
        return response()->json($docentes, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $docentes = Docente::find($id);
        if (!$docentes) {
            return response()->json('Docente no encontrado', 404);
        }
        return response()->json($docentes);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
