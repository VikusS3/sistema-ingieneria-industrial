<?php

namespace App\Http\Controllers;

use App\Models\Aula;
use Illuminate\Http\Request;

class AulaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $aulas = Aula::all();
        if ($aulas->isEmpty()) {
            return response()->json(['message' => 'No se encontraron aulas'], 404);
        }
        return response()->json($aulas);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validateData = $request->validate([
            'nombre' => 'required|max:50',
            'capacidad' => 'required|integer'
        ]);

        $aula = Aula::create($validateData);
        if (!$aula) {
            return response()->json('Error al crear el aula', 500);
        }
        return response()->json($aula, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $aula = Aula::find($id);
        if (!$aula) {
            return response()->json('Aula no encontrada', 404);
        }
        return response()->json($aula);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $aula = Aula::find($id);

        if (!$aula) {
            return response()->json('Aula no encontrada', 404);
        }

        $validateData = $request->validate([
            'nombre' => 'sometimes|required|max:50',
            'capacidad' => 'sometimes|required|integer'
        ]);

        $aula->update($validateData);
        return response()->json($aula);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $aula = Aula::find($id);
        if (!$aula) {
            return response()->json('Aula no encontrada', 404);
        }
        $aula->delete();
        return response()->json('Aula eliminada', 200);
    }
}
