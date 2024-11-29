<?php

namespace App\Http\Controllers;

use App\Events\AulaUpdated;
use App\Models\Aula;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AulaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $aulas = Aula::orderBy('nombre', 'asc')->get();
            if ($aulas->isEmpty()) {
                return response()->json(['message' => 'No se encontraron aulas'], 404);
            }
            return response()->json($aulas);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las aulas', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $validateData = Validator::make($request->all(), [
                'nombre' => 'required|max:50',
                'capacidad' => 'required|integer'
            ]);

            if ($validateData->fails()) {
                return response()->json($validateData->errors(), 422);
            }

            $aula = Aula::create($validateData->validate());
            return response()->json($aula, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear el aula', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $aula = Aula::find($id);
            if (!$aula) {
                return response()->json('Aula no encontrada', 404);
            }
            return response()->json($aula);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener el aula', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        try {
            $aula = Aula::find($id);

            if (!$aula) {
                return response()->json('Aula no encontrada', 404);
            }

            $validateData = Validator::make($request->all(), [
                'nombre' => 'required|max:50',
                'capacidad' => 'required|integer'
            ]);

            $aula->update($validateData->validate());

            broadcast(new AulaUpdated($aula));
            return response()->json($aula);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar el aula', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $aula = Aula::find($id);
            if (!$aula) {
                return response()->json('Aula no encontrada', 404);
            }
            $aula->delete();
            return response()->json('Aula eliminada', 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al eliminar el aula', 'details' => $e->getMessage()], 500);
        }
    }
}
