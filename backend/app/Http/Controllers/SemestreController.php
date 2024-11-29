<?php

namespace App\Http\Controllers;

use App\Models\Semestre;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SemestreController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $semestres = Semestre::orderBy('nombre', 'asc')->get();
            if ($semestres->isEmpty()) {
                return response()->json(['message' => 'No se encontraron semestres'], 404);
            }
            return response()->json($semestres);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los semestres', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'nombre' => 'required|max:50',
                'fecha_inicio' => 'required|date',
                'fecha_fin' => 'required|date',
                'estado' => 'required|in:activo,inactivo'
            ]);

            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 400);
            }

            $semestre = Semestre::create($validator->validated());
            return response()->json($semestre, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear el semestre', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $semestre = Semestre::find($id);
            if (!$semestre) {
                return response()->json('Semestre no encontrado', 404);
            }
            return response()->json($semestre);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener el semestre', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        try {
            $semestre = Semestre::find($id);
            if (!$semestre) {
                return response()->json('Semestre no encontrado', 404);
            }

            $validator = Validator::make($request->all(), [
                'nombre' => 'sometimes|required|max:50',
                'fecha_inicio' => 'sometimes|required|date',
                'fecha_fin' => 'sometimes|required|date',
                'estado' => 'sometimes|required|in:activo,inactivo'
            ]);

            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 400);
            }

            $semestre->update($validator->validated());
            return response()->json($semestre);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar el semestre', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $semestre = Semestre::find($id);
            if (!$semestre) {
                return response()->json('Semestre no encontrado', 404);
            }
            $semestre->delete();
            return response()->json('Semestre eliminado', 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al eliminar el semestre', 'details' => $e->getMessage()], 500);
        }
    }
}
