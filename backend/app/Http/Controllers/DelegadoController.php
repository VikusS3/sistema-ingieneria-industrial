<?php

namespace App\Http\Controllers;

use App\Models\Delegado;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DelegadoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $delegados = Delegado::orderBy('estado', 'asc')->orderBy('created_at', 'desc')->get();
            if ($delegados->isEmpty()) {
                return response()->json(['message' => 'No se encontraron delegados activos'], 404);
            }
            return response()->json($delegados);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los delegados activos', 'details' => $e->getMessage()], 500);
        }
    }

    public function getDelegadosForUser()
    {
        try {
            $delegados = Delegado::orderBy('estado', 'asc')->orderBy('created_at', 'desc')->get();
            if ($delegados->isEmpty()) {
                return response()->json(['message' => 'No se encontraron delegados activos'], 404);
            }
            return response()->json($delegados);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los delegados activos', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nombre' => 'required|max:100',
            'dni' => 'required|max:11 |min:8| unique:delegados',
            'telefono' => 'required|max:10|min:9',
            'semestre' => 'required|max:10',
            'email' => 'required|max:100|unique:delegados,email',
            'estado' => 'required|string|in:activo,inactivo',
        ]);

        //errores personalizados
        if ($validator->fails()) {
            $messages = collect($validator->errors()->all())->map(function ($error) {
                return $error;
            })->toArray();

            return response()->json(['errors' => $messages], 400);
        }

        try {
            $delegado = Delegado::create($validator->validated());
            return response()->json($delegado, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al crear el delegado', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $delegado = Delegado::find($id);
            if (!$delegado) {
                return response()->json('Delegado no encontrado', 404);
            }
            return response()->json($delegado);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener el delegado', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $delegado = Delegado::find($id);

        if (!$delegado) {
            return response()->json('Delegado no encontrado', 404);
        }

        $validator = Validator::make($request->all(), [
            'nombre' => 'sometimes|required|max:100',
            'dni' => 'sometimes|required|max:11|min:8|unique:delegados,dni,' . $id . ',id_delegado',
            'telefono' => 'sometimes|required|max:10|min:9',
            'semestre' => 'sometimes|required|max:10',
            'email' => 'sometimes|required|max:100|unique:delegados,email,' . $id . ',id_delegado',
            'estado' => 'sometimes|required|string|in:activo,inactivo',
        ]);

        if ($validator->fails()) {
            $messages = collect($validator->errors()->all())->map(function ($error) {
                return $error;
            })->toArray();

            return response()->json(['errors' => $messages], 400);
        }

        try {
            $delegado->update($validator->validated());
            return response()->json($delegado);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al actualizar el delegado', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $delegado = Delegado::find($id);
        if (!$delegado) {
            return response()->json(['message' => 'Delegado no encontrado'], 404);
        }
        try {
            $delegado->update(['estado' => 'inactivo']);
            return response()->json(['message' => 'Delegado marcado como inactivo']);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al marcar el delegado como inactivo', 'details' => $e->getMessage()], 500);
        }
    }

    public function showDelegadosActivos()
    {
        try {
            $delegados = Delegado::where('estado', 'activo')->get();
            if ($delegados->isEmpty()) {
                return response()->json(['message' => 'No se encontraron delegados activos'], 404);
            }
            return response()->json($delegados);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los delegados activos', 'details' => $e->getMessage()], 500);
        }
    }

    /*
        Estadisticas de delegados
    */

    public function getDelegadosPorSemestre()
    {
        try {
            $delegados = Delegado::select('semestre', Delegado::raw('count(*) as cantidad'))
                ->groupBy('semestre')
                ->orderBy('semestre', 'asc')
                ->get();
            return response()->json($delegados);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las estadísticas de delegados por semestre', 'details' => $e->getMessage()], 500);
        }
    }
}
