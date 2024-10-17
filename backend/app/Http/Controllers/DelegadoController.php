<?php

namespace App\Http\Controllers;

use App\Models\Delegado;
use Illuminate\Http\Request;

class DelegadoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $delegado = Delegado::all();
        if ($delegado->isEmpty()) {
            return response()->json(['message' => 'No se encontraron delegados'], 404);
        }
        return response()->json($delegado);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validateData = $request->validate([
            'nombre' => 'required|max:100',
            'dni' => 'required|max:9',
            'telefono' => 'required|max:10',
            'email' => 'required|max:100'
        ]);

        $delegado = Delegado::create($validateData);
        if (!$delegado) {
            return response()->json('Error al crear el delegado', 500);
        }
        return response()->json($delegado, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $delegado = Delegado::find($id);
        if (!$delegado) {
            return response()->json('Delegado no encontrado', 404);
        }
        return response()->json($delegado);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $delegado = Delegado::find($id);

        if (!$delegado) {
            return response()->json('Delegado no encontrado', 404);
        }

        $validateData = $request->validate([
            'nombre' => 'sometimes|required|max:100',
            'dni' => 'sometimes|required|max:9',
            'telefono' => 'sometimes|required|max:10',
            'email' => 'sometimes|required|max:100'
        ]);

        $delegado->update($validateData);
        if (!$delegado) {
            return response()->json('Error al actualizar el delegado', 500);
        }
        return response()->json($delegado);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $delegado = Delegado::find($id);
        if (!$delegado) {
            return response()->json('Delegado no encontrado', 404);
        }
        $delegado->delete();
        return response()->json('Delegado eliminado');
    }
}
