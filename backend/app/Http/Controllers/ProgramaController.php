<?php

namespace App\Http\Controllers;

use App\Models\Programa;
use Illuminate\Http\Request;

class ProgramaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $progamas = Programa::all();
        if ($progamas->isEmpty()) {
            return response()->json(['message' => 'No se encontraron programas'], 404);
        }
        return response()->json($progamas);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validateData = $request->validate([
            'codigo' => 'required|max:10',
            'nombre' => 'required|max:100',
            'descripcion' => 'required|max:255'
        ]);

        $programa = Programa::create($validateData);
        if (!$programa) {
            return response()->json('Error al crear el programa', 500);
        }
        return response()->json($programa, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $programa = Programa::find($id);
        if (!$programa) {
            return response()->json('Programa no encontrado', 404);
        }
        return response()->json($programa);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $programa = Programa::find($id);

        if (!$programa) {
            return response()->json('Programa no encontrado', 404);
        }

        $validateData = $request->validate([
            'codigo' => 'sometimes|required|max:10',
            'nombre' => 'sometimes|required|max:100',
            'descripcion' => 'sometimes|required|max:255'
        ]);

        // Utiliza update para guardar directamente
        $programa->update($validateData);
        if (!$programa) {
            return response()->json('Error al actualizar el programa', 500);
        }
        return response()->json($programa);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $programa = Programa::find($id);
        if (is_null($programa)) {
            return response()->json('Programa no encontrado', 404);
        }

        $programa->delete();
        return response()->json('Programa eliminado', 200);
    }
}
