<?php

namespace App\Http\Controllers;

use App\Models\Semestre;
use Illuminate\Http\Request;

class SemestreController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $semestres = Semestre::all();
        if ($semestres->isEmpty()) {
            return response()->json(['message' => 'No se encontraron semestres'], 404);
        }
        return response()->json($semestres);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validateDate = $request->validate([
            'nombre' => 'required|max:50',
            'fecha_inicio' => 'required|date',
            'fecha_fin' => 'required|date'
        ]);

        $semestre = Semestre::create($validateDate);
        if (!$semestre) {
            return response()->json('Error al crear el semestre', 500);
        }
        return response()->json($semestre, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $semestre = Semestre::find($id);
        if (!$semestre) {
            return response()->json('Semestre no encontrado', 404);
        }
        return response()->json($semestre);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $semestre = Semestre::find($id);
        if (!$semestre) {
            return response()->json('Semestre no encontrado', 404);
        }

        $validateDate = $request->validate([
            'nombre' => 'sometimes|required|max:50',
            'fecha_inicio' => 'sometimes|required|date',
            'fecha_fin' => 'sometimes|required|date'
        ]);

        $semestre->update($validateDate);
        if (!$semestre) {
            return response()->json('Error al actualizar el semestre', 500);
        }
        return response()->json($semestre);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $semestre = Semestre::find($id);
        if (!$semestre) {
            return response()->json('Semestre no encontrado', 404);
        }
        $semestre->delete();
        return response()->json('Semestre eliminado', 200);
    }
}
