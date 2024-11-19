<?php

namespace App\Http\Controllers;

use App\Models\Eventos;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EventoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $eventos = Eventos::orderBy('estado', 'asc')->paginate(8);
            if ($eventos->isEmpty()) {
                return response()->json(['message' => 'No se encontraron eventos'], 404);
            }
            return response()->json($eventos);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los eventos', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $validateData = Validator::make($request->all(), [
                'tipo' => 'required|max:50',
                'nombre' => 'required|max:50',
                'dia' => 'required|date',
                'hora' => 'required|date_format:H:i:s',
                'lugar' => 'required|max:100',
                'ponentes' => 'required|max:100',
                'detalles' => 'required',
                'estado' => 'required|in:Activo,Inactivo'
            ]);


            // Si la validación falla mostrar errores personalizados
            if ($validateData->fails()) {
                $errors = $validateData->errors()->all();
                return response()->json(['errors' => $errors], 400);
            }

            $evento = Eventos::create($validateData->validate());
            return response()->json($evento, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear el evento', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $evento = Eventos::find($id);
            if (!$evento) {
                return response()->json('Evento no encontrado', 404);
            }
            return response()->json($evento);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener el evento', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        try {
            $evento = Eventos::find($id);

            if (!$evento) {
                return response()->json('Evento no encontrado', 404);
            }

            $validateData = Validator::make($request->all(), [
                'tipo' => 'required|max:50',
                'nombre' => 'required|max:50',
                'dia' => 'required|date',
                'hora' => 'required|date_format:H:i:s',
                'lugar' => 'required|max:100',
                'ponentes' => 'required|max:100',
                'detalles' => 'required',
                'estado' => 'required|max:50'
            ]);

            // Si la validación falla mostrar errores personalizados
            if ($validateData->fails()) {
                $errors = $validateData->errors()->all();
                return response()->json(['errors' => $errors], 400);
            }

            $evento->update($validateData->validate());
            return response()->json($evento);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar el evento', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //que el estado sea inactivo
        try {
            $evento = Eventos::find($id);

            if (!$evento) {
                return response()->json('Evento no encontrado', 404);
            }

            $evento->update(['estado' => 'Inactivo']);
            return response()->json('Evento eliminado');
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al eliminar el evento', 'details' => $e->getMessage()], 500);
        }
    }
}
