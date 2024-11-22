<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\MesaDeAyuda;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MesaDeAyudaController extends Controller
{
    public function index()
    {
        try {
            $mesaDeAyuda = MesaDeAyuda::paginate(8);
            if ($mesaDeAyuda->isEmpty()) {
                return response()->json(['message' => 'No se encontraron solicitudes'], 404);
            }
            return response()->json($mesaDeAyuda);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las solicitudes', 'details' => $e->getMessage()], 500);
        }
    }


    public function store(Request $request)
    {
        try {
            $validateData = Validator::make($request->all(), [
                'nombres_apellidos' => 'required|max:255|string',
                'correo' => 'required|email|unique:mesa_de_ayuda',
                'numero_celular' => 'required|max:9',
                'tipo_usuario' => 'required|in:docente,alumno',
                'tema' => 'required|max:150',
                'descripcion' => 'required|string',
                'prioridad' => 'required|in:alta,media,baja'
            ]);

            if ($validateData->fails()) {
                return response()->json($validateData->errors(), 422);
            }

            $mesaDeAyuda = MesaDeAyuda::create($validateData->validate());
            return response()->json($mesaDeAyuda, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear la solicitud', 'details' => $e->getMessage()], 500);
        }
    }


    public function show(string $id)
    {
        try {
            $mesaDeAyuda = MesaDeAyuda::find($id);
            if (!$mesaDeAyuda) {
                return response()->json('Solicitud no encontrada', 404);
            }
            return response()->json($mesaDeAyuda);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener la solicitud', 'details' => $e->getMessage()], 500);
        }
    }

    public function update(Request $request, string $id)
    {
        try {
            $mesaDeAyuda = MesaDeAyuda::find($id);
            if (!$mesaDeAyuda) {
                return response()->json('Solicitud no encontrada', 404);
            }

            $validateData = Validator::make($request->all(), [
                'fecha_hora_atencion' => 'nullable|date', // Fecha y hora de atención opcional
                'atendido_por' => 'nullable|string|max:255', // Nombre de quien atendió
                'tema' => 'sometimes|string|max:255', // Tema de la solicitud
                'descripcion' => 'sometimes|string', // Descripción de la solicitud
                'prioridad' => 'sometimes|in:alta,media,baja', // Nivel de prioridad
            ]);

            if ($validateData->fails()) {
                return response()->json($validateData->errors(), 422);
            }

            $mesaDeAyuda->update($validateData->validate());
            return response()->json($mesaDeAyuda);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar la solicitud', 'details' => $e->getMessage()], 500);
        }
    }

    public function destroy(string $id)
    {
        try {
            $mesaDeAyuda = MesaDeAyuda::find($id);
            if (!$mesaDeAyuda) {
                return response()->json('Solicitud no encontrada', 404);
            }
            $mesaDeAyuda->delete();
            return response()->json('Solicitud eliminada', 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al eliminar la solicitud', 'details' => $e->getMessage()], 500);
        }
    }
}
