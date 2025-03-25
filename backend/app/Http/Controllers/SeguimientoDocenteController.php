<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\SeguimientoDocente;
use Illuminate\Http\Request;

class SeguimientoDocenteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $seguimiento_docentes = SeguimientoDocente::with('docente', 'curso.programa')->get();
            return response()->json($seguimiento_docentes);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $request->validate([
                'id_docente' => 'required|exists:docentes,id_docente',
                'id_curso' => 'required|exists:cursos,id_curso',
            ]);

            // Verificar si ya existe un seguimiento para este curso y docente
            $existe = SeguimientoDocente::where('id_docente', $request->id_docente)
                ->where('id_curso', $request->id_curso)
                ->first();

            if ($existe) {
                return response()->json(['message' => 'El seguimiento ya existe'], 400);
            }

            // Crear un nuevo registro con las 16 clases vacías
            $clasesVacias = array_fill(1, 16, [
                'asistencia' => false,
                'material_subido' => false,
                'clase_grabada' => false,
                'observaciones' => ''
            ]);

            $seguimiento = SeguimientoDocente::create([
                'id_docente' => $request->id_docente,
                'id_curso' => $request->id_curso,
                'clases' => $clasesVacias
            ]);

            return response()->json($seguimiento, 201);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $seguimiento = SeguimientoDocente::with(['docente', 'curso'])->findOrFail($id);
            return response()->json($seguimiento);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function updateClase(Request $request, string $id)
    {
        $request->validate([
            'asistencia' => 'boolean',
            'material_subido' => 'boolean',
            'clase_grabada' => 'boolean',
            'observaciones' => 'nullable|string',
        ]);

        try {
            $seguimiento = SeguimientoDocente::findOrFail($id);
            $clases = $seguimiento->clases;

            // Verificar que el número de clase sea válido
            if (!isset($clases[$request->numero_clase])) {
                return response()->json(['message' => 'Número de clase inválido'], 400);
            }

            // Actualizar solo los valores enviados
            $clases[$request->numero_clase] = array_merge($clases[$request->numero_clase], $request->all());
            $seguimiento->clases = $clases;
            $seguimiento->save();

            return response()->json($seguimiento);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function update(Request $request, string $id)
    {
        $request->validate([
            'id_docente' => 'required|exists:docentes,id_docente',
            'id_curso' => 'required|exists:cursos,id_curso',
        ]);

        try {
            $seguimiento = SeguimientoDocente::findOrFail($id);
            $seguimiento->update($request->all());
            return response()->json($seguimiento);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $seguimiento = SeguimientoDocente::find($id);
            if (!$seguimiento) {
                return response()->json(['error' => 'Seguimiento no encontrado'], 404);
            }
            $seguimiento->delete();
            return response()->json(['message' => 'Seguimiento eliminado correctamente']);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }
}
