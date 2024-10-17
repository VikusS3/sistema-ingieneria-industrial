<?php

namespace App\Http\Controllers;

use App\Models\Programa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Exception;

class ProgramaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $progamas = Programa::all();
            if ($progamas->isEmpty()) {
                return response()->json(['message' => 'No se encontraron programas'], 404);
            }
            return response()->json($progamas);
        } catch (Exception $e) {
            return response()->json(['error' => 'Error al obtener los programas', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'codigo' => 'required|max:10',
            'nombre' => 'required|max:100',
            'descripcion' => 'required|max:255'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        try {
            $programa = Programa::create($validator->validated());
            return response()->json($programa, 201);
        } catch (Exception $e) {
            return response()->json(['error' => 'Error al crear el programa', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $programa = Programa::find($id);
            if (!$programa) {
                return response()->json('Programa no encontrado', 404);
            }
            return response()->json($programa);
        } catch (Exception $e) {
            return response()->json(['error' => 'Error al obtener el programa', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validator = Validator::make($request->all(), [
            'codigo' => 'sometimes|required|max:10',
            'nombre' => 'sometimes|required|max:100',
            'descripcion' => 'sometimes|required|max:255'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        try {
            $programa = Programa::find($id);
            if (!$programa) {
                return response()->json('Programa no encontrado', 404);
            }

            $programa->update($validator->validated());
            return response()->json($programa);
        } catch (Exception $e) {
            return response()->json(['error' => 'Error al actualizar el programa', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $programa = Programa::find($id);
            if (is_null($programa)) {
                return response()->json('Programa no encontrado', 404);
            }

            $programa->delete();
            return response()->json('Programa eliminado', 200);
        } catch (Exception $e) {
            return response()->json(['error' => 'Error al eliminar el programa', 'details' => $e->getMessage()], 500);
        }
    }
}
