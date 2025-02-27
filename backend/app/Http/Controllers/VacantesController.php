<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Vacante;
use Illuminate\Support\Facades\Validator;

class VacantesController extends Controller
{
    public function index()
    {
        try {
            $vacantes = Vacante::orderBy('programa', 'asc')->get();
            if ($vacantes->isEmpty()) {
                return response()->json(['message' => 'No se encontraron vacantes'], 404);
            }
            return response()->json($vacantes);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las vacantes', 'details' => $e->getMessage()], 500);
        }
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'programa' => 'required|max:100',
            'vacantes_disponibles' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        try {
            $vacante = Vacante::create($validator->validated());
            return response()->json($vacante, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear la vacante', 'details' => $e->getMessage()], 500);
        }
    }

    public function show(string $id)
    {
        try {
            $vacante = Vacante::find($id);
            if (!$vacante) {
                return response()->json('Vacante no encontrada', 404);
            }
            return response()->json($vacante);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener la vacante', 'details' => $e->getMessage()], 500);
        }
    }


    public function update(Request $request, string $id)
    {
        $validator = Validator::make($request->all(), [
            'programa' => 'required|max:100',
            'vacantes_disponibles' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        try {
            $vacante = Vacante::find($id);
            if (!$vacante) {
                return response()->json('Vacante no encontrada', 404);
            }
            $vacante->update($validator->validated());
            return response()->json($vacante);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar la vacante', 'details' => $e->getMessage()], 500);
        }
    }

    public function destroy(string $id)
    {
        try {
            $vacante = Vacante::find($id);
            if (!$vacante) {
                return response()->json('Vacante no encontrada', 404);
            }
            $vacante->delete();
            return response()->json('Vacante eliminada');
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al eliminar la vacante', 'details' => $e->getMessage()], 500);
        }
    }
}
