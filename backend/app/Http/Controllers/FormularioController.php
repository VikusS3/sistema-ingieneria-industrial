<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Formulario;

class FormularioController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $formulario = Formulario::all();
            if ($formulario->isEmpty()) {
                return response()->json(['message' => 'No se encontraron formularios.'], 404);
            }
            return response()->json($formulario, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener los formularios.', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string',
            'descripcion' => 'required|string',
            'creado_por' => 'required|string',
        ]);

        if ($request->fails()) {
            return response()->json(['errors' => $request->errors()], 400);
        }

        try {
            $formulario = Formulario::create($request->validated());
            return response()->json($formulario, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear el formulario', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $formulario = Formulario::find($id);
            if (!$formulario) {
                return response()->json('Formulario no encontrado', 404);
            }
            return response()->json($formulario, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al obtener el formulario.', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $formulario = Formulario::find($id);
        if (!$formulario) {
            return response()->json('Formulario no encontrado.', 404);
        }

        $request->validate([
            'nombre' => 'required|string',
            'descripcion' => 'required|string',
            'creado_por' => 'required|string',
        ]);

        try {
            $formulario->update($request->validated());
            return response()->json($formulario, 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al actualizar el formulario.', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $formulario = Formulario::find($id);
        if (!$formulario) {
            return response()->json('Formulario no encontrado.', 404);
        }

        try {
            $formulario->delete();
            return response()->json('Formulario eliminado.', 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al eliminar el formulario.', 'error' => $e->getMessage()], 500);
        }
    }
}
