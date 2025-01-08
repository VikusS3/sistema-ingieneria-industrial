<?php

namespace App\Http\Controllers;

use App\Models\Respuesta;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RespuestaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $respuestas = Respuesta::with('formulario')->get();
        if ($respuestas->isEmpty()) {
            return response()->json(['message' => 'No se encontraron respuestas'], 404);
        }
        return response()->json($respuestas);
    }

    //obtener preguntas de un formulario
    public function getRespuestasByFormularioId($formulario_id)
    {
        $respuestas = Respuesta::where('formulario_id', $formulario_id)->get();
        if ($respuestas->isEmpty()) {
            return response()->json(['message' => 'No se encontraron respuestas'], 404);
        }
        return response()->json($respuestas);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'formulario_id' => 'required|integer',
            'nombre_encuestado' => 'required|string',
            'correo_encuestado' => 'required|email'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        try {
            $respuesta = Respuesta::create($validator->validated());
            return response()->json($respuesta, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear la respuesta', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $respuesta = Respuesta::with('respuestas')->find($id);
        if (!$respuesta) {
            return response()->json('Respuesta no encontrada', 404);
        }
        return response()->json($respuesta);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validator = Validator::make($request->all(), [
            'formulario_id' => 'required|integer',
            'nombre_encuestado' => 'required|string',
            'correo_encuestado' => 'required|email'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        try {
            $respuesta = Respuesta::find($id);
            if (!$respuesta) {
                return response()->json('Respuesta no encontrada', 404);
            }
            $respuesta->update($validator->validated());
            return response()->json($respuesta);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar la respuesta', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $respuesta = Respuesta::find($id);
        if (!$respuesta) {
            return response()->json('Respuesta no encontrada', 404);
        }
        $respuesta->delete();
        return response()->json('Respuesta eliminada', 200);
    }
}
