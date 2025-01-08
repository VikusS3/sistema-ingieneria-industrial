<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\RespuestaDetalle;
use Illuminate\Support\Facades\Validator;

class RespuestaDetalleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $respuestaDetalles = RespuestaDetalle::with('pregunta', 'respuesta')->get();
        if ($respuestaDetalles->isEmpty()) {
            return response()->json(['message' => 'No se encontraron detalles de respuestas'], 404);
        }
        return response()->json($respuestaDetalles);
    }

    //obtener detalles de respuestas por respuesta_id
    public function getRespuestaDetallesByRespuestaId($respuesta_id)
    {
        $respuestaDetalles = RespuestaDetalle::where('respuesta_id', $respuesta_id)->get();
        if ($respuestaDetalles->isEmpty()) {
            return response()->json(['message' => 'No se encontraron detalles de respuestas'], 404);
        }
        return response()->json($respuestaDetalles);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'respuesta_id' => 'required|integer',
            'pregunta_id' => 'required|integer',
            'respuesta' => 'required|string'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        try {
            $respuestaDetalle = RespuestaDetalle::create($validator->validated());
            return response()->json($respuestaDetalle, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear el detalle de respuesta', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $respuestaDetalle = RespuestaDetalle::find($id);
        if ($respuestaDetalle == null) {
            return response()->json(['message' => 'Detalle de respuesta no encontrado'], 404);
        }
        return response()->json($respuestaDetalle);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validator = Validator::make($request->all(), [
            'respuesta_id' => 'sometimes|required|integer',
            'pregunta_id' => 'sometimes|required|integer',
            'respuesta' => 'sometimes|required|string'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        $respuestaDetalle = RespuestaDetalle::find($id);
        if ($respuestaDetalle == null) {
            return response()->json(['message' => 'Detalle de respuesta no encontrado'], 404);
        }

        try {
            $respuestaDetalle->update($validator->validated());
            return response()->json($respuestaDetalle, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar el detalle de respuesta', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $respuestaDetalle = RespuestaDetalle::find($id);
        if ($respuestaDetalle == null) {
            return response()->json(['message' => 'Detalle de respuesta no encontrado'], 404);
        }

        try {
            $respuestaDetalle->delete();
            return response()->json(['message' => 'Detalle de respuesta eliminado'], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al eliminar el detalle de respuesta', 'details' => $e->getMessage()], 500);
        }
    }
}
