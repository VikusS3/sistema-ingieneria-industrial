<?php

namespace App\Http\Controllers;

use App\Models\Formulario;
use App\Models\Respuesta;
use App\Models\RespuestaDetalle;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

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

    //funcion para obtener un formulario con sus preguntas, incluyendo sus opciones
    public function showFormulario($id)
    {
        $formulario = Formulario::with('preguntas')->find($id);
        if (!$formulario) {
            return response()->json(['message' => 'Formulario no encontrado'], 404);
        }
        return response()->json($formulario);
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
    public function storeRespuestas(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'formulario_id' => 'required|exists:formularios,id',
            'nombre_encuestado' => 'required|string|max:255',
            'correo_encuestado' => [
                'required',
                'email',
                Rule::unique('respuestas')->where(function ($query) use ($request) {
                    return $query->where('formulario_id', $request->formulario_id);
                }),
            ],
            'respuestas' => 'required|array',
            'respuestas.*.pregunta_id' => 'required|exists:preguntas,id',
            'respuestas.*.respuesta' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 400);
        }

        // Obtener los datos validados
        $data = $validator->validated();

        try {
            // Crear la respuesta principal
            $respuesta = Respuesta::create([
                'formulario_id' => $data['formulario_id'],
                'nombre_encuestado' => $data['nombre_encuestado'],
                'correo_encuestado' => $data['correo_encuestado'],
            ]);

            // Guardar los detalles de las respuestas
            foreach ($data['respuestas'] as $detalle) {
                RespuestaDetalle::create([
                    'respuesta_id' => $respuesta->id,
                    'pregunta_id' => $detalle['pregunta_id'],
                    'respuesta' => $detalle['respuesta'],
                ]);
            }

            return response()->json(['message' => 'Respuestas guardadas exitosamente']);
        } catch (\Illuminate\Database\QueryException $e) {
            // Si es un error por duplicado de correo
            if ($e->getCode() == 23000) {
                return response()->json(['error' => 'El correo ya ha sido registrado en otra respuesta.'], 400);
            }

            // Si es cualquier otro error, lo capturamos y mostramos un mensaje genérico
            return response()->json(['error' => 'Hubo un problema al guardar las respuestas. Intente de nuevo más tarde.'], 500);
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
