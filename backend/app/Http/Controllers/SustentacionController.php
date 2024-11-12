<?php

namespace App\Http\Controllers;

use App\Models\Sustentaciones;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

use function Illuminate\Log\log;

class SustentacionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $sustentaciones = Sustentaciones::with('jurado_presidente', 'jurado_examinador_1', 'jurado_examinador_2', 'asesor')->paginate(6);
        if ($sustentaciones->isEmpty()) {
            return response()->json(['message' => 'No se encontraron sustentaciones'], 404);
        }
        return response()->json($sustentaciones, 200);
    }



    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validateData = Validator::make($request->all(), [
            'nombre_sustentador' => 'required|string',
            'grado_sustentar' => 'required|string',
            'mencion' => 'required|string',
            'nombre_tesis' => 'required|string',
            'jurado_presidente' => 'required|integer',
            'jurado_examinador_1' => 'required|integer',
            'jurado_examinador_2' => 'required|integer',
            'asesor' => 'required|integer',
            'dia' => 'required|date',
            'hora' => 'required|date_format:H:i:s',
            'lugar' => 'required|string',
            'estado' => 'required|string'
        ]);

        // Si la validación falla
        if ($validateData->fails()) {
            return response()->json(['errors' => $validateData->errors()], 422);
        }

        try {
            $sustentacion = Sustentaciones::create($validateData->validate());
            return response()->json($sustentacion, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $sustentacion = Sustentaciones::with('jurado_presidente', 'jurado_examinador_1', 'jurado_examinador_2', 'asesor')->find($id);
        if ($sustentacion === null) {
            return response()->json(['message' => 'Sustentación no encontrada'], 404);
        }
        return response()->json($sustentacion, 200);
    }



    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        log($request);
        $sustentacion = Sustentaciones::find($id);
        if ($sustentacion === null) {
            return response()->json(['message' => 'Sustentación no encontrada'], 404);
        }

        $validateData = Validator::make($request->all(), [
            'nombre_sustentador' => 'sometimes|required|string',
            'grado_sustentar' => 'sometimes|required|string',
            'mencion' => 'sometimes|required|string',
            'nombre_tesis' => 'sometimes|required|string',
            'jurado_presidente' => 'sometimes|required|integer',
            'jurado_examinador_1' => 'sometimes|required|integer',
            'jurado_examinador_2' => 'sometimes|required|integer',
            'asesor' => 'sometimes|required|integer',
            'dia' => 'sometimes|required|date',
            'hora' => 'sometimes|required|date_format:H:i:s',
            'lugar' => 'sometimes|required|string',
            'estado' => 'sometimes|required|string'
        ]);


        // Si la validación falla
        if ($validateData->fails()) {
            return response()->json(['errors' => $validateData->errors()], 422);
        }

        try {
            $sustentacion->update($validateData->validate());
            return response()->json($sustentacion, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $sustentacion = Sustentaciones::find($id);
        if ($sustentacion === null) {
            return response()->json(['message' => 'Sustentación no encontrada'], 404);
        }

        try {
            $sustentacion->delete();
            return response()->json(['message' => 'Sustentación eliminada'], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }


    /* Funciones para obtener estadisticas */
    public function getGradoSustentacion()
    {
        $data = Sustentaciones::select('grado_sustentar', Sustentaciones::raw('count(*) as total'))
            ->groupBy('grado_sustentar')
            ->get();
        return response()->json($data, 200);
    }

    public function getSustentacionesAnio()
    {
        $data = Sustentaciones::select(Sustentaciones::raw('YEAR(dia) as anio'), Sustentaciones::raw('count(*) as total'))
            ->groupBy(Sustentaciones::raw('YEAR(dia)'))
            ->get();
        return response()->json($data, 200);
    }
}
