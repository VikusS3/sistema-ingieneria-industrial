<?php

namespace App\Http\Controllers;

use App\Models\Curso;
use Illuminate\Http\Request;

class CursoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $cursos = Curso::all();
        if ($cursos->isEmpty()) {
            return response()->json(['message' => 'No se encontraron cursos.'], 404);
        }
        return response()->json($cursos, 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validateDate = $request->validate([
            'nombre' => 'required|string',
            'ciclo' => 'required|string',
            'seccion' => 'required|string',
            'creditaje' => 'required|integer',
            'dias' => 'required|string|in:Lunes,Martes,Miercoles,Jueves,Viernes,Sabado,Domingo',
            'id_programa' => 'required|integer',
            'id_delegado' => 'required|integer',
        ]);

        $curso = Curso::create($validateDate);
        if (!$curso) {
            return response()->json('Error al crear el curso.', 500);
        }
        return response()->json($curso, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $curso = Curso::find($id);
        if (!$curso) {
            return response()->json('Curso no encontrado.', 404);
        }
        return response()->json($curso, 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $curso = Curso::find($id);
        if (!$curso) {
            return response()->json('Curso no encontrado.', 404);
        }

        $validateDate = $request->validate([
            'nombre' => 'sometimes|required|string',
            'ciclo' => 'sometimes|required|string',
            'seccion' => 'sometimes|required|string',
            'creditaje' => 'sometimes|required|integer',
            'dias' => 'sometimes|required|string|in:Lunes,Martes,Miercoles,Jueves,Viernes,Sabado,Domingo',
            'id_programa' => 'sometimes|required|integer',
            'id_delegado' => 'sometimes|required|integer',
        ]);

        $curso->update($validateDate);
        if (!$curso) {
            return response()->json('Error al actualizar el curso.', 500);
        }
        return response()->json($curso, 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $curso = Curso::find($id);
        if (!$curso) {
            return response()->json('Curso no encontrado.', 404);
        }
        $curso->delete();
        return response()->json('Curso eliminado.', 200);
    }
}
