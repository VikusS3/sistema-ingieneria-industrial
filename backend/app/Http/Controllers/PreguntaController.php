<?php

namespace App\Http\Controllers;

use App\Models\Pregunta;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PreguntaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $preguntas = Pregunta::all();
        if ($preguntas->isEmpty()) {
            return response()->json(['message' => 'No se encontraron preguntas'], 404);
        }
        return response()->json($preguntas);
    }

    public function storeMultiple(Request $request)
    {
        $data = $request->input('data'); // Array de preguntas desde la solicitud

        foreach ($data as $pregunta) {
            Pregunta::create([
                'formulario_id' => $pregunta['formulario_id'],
                'pregunta' => $pregunta['pregunta'],
                'tipo_pregunta' => $pregunta['tipo_pregunta'],
                'opciones' => json_encode($pregunta['opciones']), // Convertir el array a JSON
                'orden' => $pregunta['orden'],
                'pregunta_padre_id' => $pregunta['pregunta_padre_id'] ?? null, // Campo opcional
                'condiciones_visibilidad' => json_encode($pregunta['condiciones_visibilidad'] ?? []), // Campo opcional
            ]);
        }

        return response()->json(['message' => 'Preguntas creadas correctamente'], 201);
    }

    public function getPreguntasByFormularioId(string $formularioId)
    {
        $preguntas = Pregunta::where('formulario_id', $formularioId)
            ->with('preguntasHijas') // Cargar preguntas hijas
            ->orderBy('orden', 'asc')
            ->get();

        if ($preguntas->isEmpty()) {
            return response()->json(['message' => 'No se encontraron preguntas'], 404);
        }

        return response()->json($preguntas);
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'formulario_id' => 'required|integer',
            'pregunta' => 'required|string',
            'tipo_pregunta' => 'required|in:seleccion_unica,seleccion_multiple,escala,texto',
            'opciones' => 'nullable|array',
            'orden' => 'required|integer',
            'pregunta_padre_id' => 'nullable|integer|exists:preguntas,id',
            'condiciones_visibilidad' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        $validatedData = $validator->validated();
        $validatedData['pregunta'] = ucfirst(strtolower($validatedData['pregunta']));
        $validatedData['condiciones_visibilidad'] = $validatedData['condiciones_visibilidad'] ?? [];

        try {
            $pregunta = Pregunta::create($validatedData);
            return response()->json($pregunta, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear la pregunta', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $pregunta = Pregunta::find($id);
        if (!$pregunta) {
            return response()->json('Pregunta no encontrada', 404);
        }
        return response()->json($pregunta);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validator = Validator::make($request->all(), [
            'formulario_id' => 'sometimes|required|integer',
            'pregunta' => 'sometimes|required|string',
            'tipo_pregunta' => 'sometimes|required|in:seleccion_unica,seleccion_multiple,escala,texto',
            'opciones' => 'sometimes|nullable|array',
            'orden' => 'sometimes|required|integer',
            'pregunta_padre_id' => 'sometimes|nullable|integer|exists:preguntas,id',
            'condiciones_visibilidad' => 'sometimes|nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        $pregunta = Pregunta::find($id);
        if (!$pregunta) {
            return response()->json('Pregunta no encontrada', 404);
        }

        try {
            $data = $validator->validated();
            $data['condiciones_visibilidad'] = $data['condiciones_visibilidad'] ?? [];
            $pregunta->update($data);
            return response()->json($pregunta);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar la pregunta', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $pregunta = Pregunta::find($id);
        if (!$pregunta) {
            return response()->json('Pregunta no encontrada', 404);
        }

        try {
            $pregunta->delete();
            return response()->json('Pregunta eliminada', 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al eliminar la pregunta', 'details' => $e->getMessage()], 500);
        }
    }
}
