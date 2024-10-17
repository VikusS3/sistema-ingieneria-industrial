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
        if ($docentes->isEmpty()) {
            return response()->json(['message' => 'No se encontraron docentes'], 404);
        }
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

        $docente = Docente::create($validateDate);
        if (!$docente) {
            return response()->json('Error al crear el docente', 500);
        }
        return response()->json($docente, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $docente = Docente::find($id);
        if (!$docente) {
            return response()->json('Docente no encontrado', 404);
        }
        return response()->json($docente);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $docente = Docente::find($id);

        if (!$docente) {
            return response()->json('Docente no encontrado', 404);
        }

        $validateDate = $request->validate([
            'nombre' => 'sometimes|required|max:100',
            'apellido' => 'sometimes|required|max:100',
            'email' => 'sometimes|required|max:255',
            'biografia' => 'sometimes|required',
            'grado_academico' => 'sometimes|required|max:20',
            'dni' => 'sometimes|required|max:11',
            'telefono' => 'sometimes|required|max:10',
            'cumpleanios' => 'sometimes|required|date',
            'estado' => 'sometimes|required|boolean',
        ]);

        $docente->update($validateDate);
        if (!$docente) {
            return response()->json('Error al actualizar el docente', 500);
        }
        return response()->json($docente);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
