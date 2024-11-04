<?php

namespace App\Http\Controllers;

use App\Models\Delegado;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DelegadoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $delegados = Delegado::where('estado', 'activo')->paginate(8);
            if ($delegados->isEmpty()) {
                return response()->json(['message' => 'No se encontraron delegados activos'], 404);
            }
            return response()->json($delegados);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los delegados activos', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'nombre' => 'required|max:100',
                'dni' => 'required|max:9',
                'telefono' => 'required|max:10',
                'semestre' => 'required|max:10',
                'email' => 'required|max:100',
                'estado' => 'required|string|in:activo,inactivo',
            ]);

            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 400);
            }

            $delegado = Delegado::create($validator->validated());
            return response()->json($delegado, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear el delegado', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $delegado = Delegado::find($id);
            if (!$delegado) {
                return response()->json('Delegado no encontrado', 404);
            }
            return response()->json($delegado);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener el delegado', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        try {
            $delegado = Delegado::find($id);

            if (!$delegado) {
                return response()->json('Delegado no encontrado', 404);
            }

            $validator = Validator::make($request->all(), [
                'nombre' => 'sometimes|required|max:100',
                'dni' => 'sometimes|required|max:9',
                'telefono' => 'sometimes|required|max:10',
                'semestre' => 'sometimes|required|max:10',
                'email' => 'sometimes|required|max:100',
                'estado' => 'sometimes|required|string|in:activo,inactivo',
            ]);

            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 400);
            }

            $delegado->update($validator->validated());
            return response()->json($delegado);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar el delegado', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $delegado = Delegado::find($id);
            if (!$delegado) {
                return response()->json('Delegado no encontrado', 404);
            }
            $delegado->activo = 'inactivo';
            $delegado->save();
            return response()->json('Delegado marcado como inactivo');
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al marcar el delegado como inactivo', 'details' => $e->getMessage()], 500);
        }
    }

    // public function destroy(string $id)
    // {
    //     try {
    //         $delegado = Delegado::find($id);
    //         if (!$delegado) {
    //             return response()->json('Delegado no encontrado', 404);
    //         }
    //         $delegado->delete();
    //         return response()->json('Delegado eliminado');
    //     } catch (\Exception $e) {
    //         return response()->json(['error' => 'Error al eliminar el delegado', 'details' => $e->getMessage()], 500);
    //     }
    // }
}
