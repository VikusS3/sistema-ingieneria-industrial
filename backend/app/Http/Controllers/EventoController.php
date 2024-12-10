<?php

namespace App\Http\Controllers;

use App\Models\Eventos;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class EventoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $eventos = Eventos::orderBy('estado', 'asc')->orderBy('created_at', 'desc')->paginate(8);
            if ($eventos->isEmpty()) {
                return response()->json(['message' => 'No se encontraron eventos'], 404);
            }
            return response()->json($eventos);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los eventos', 'details' => $e->getMessage()], 500);
        }
    }

    public function getEventosForUser()
    {
        try {
            $eventos = Eventos::orderBy('estado', 'asc')->get();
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
                'nombre' => 'required|max:100',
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
                'nombre' => 'required|max:100',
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

    /*Estadisticas de Eventos */
    public function getEventosByTipo()
    {
        try {
            $eventos = Eventos::select('tipo', DB::raw('count(*) as total'))
                ->groupBy('tipo')
                ->get();
            return response()->json($eventos);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las estadisticas de eventos', 'details' => $e->getMessage()], 500);
        }
    }

    public function getEventosByAnio()
    {
        try {
            $eventos = Eventos::select(DB::raw('YEAR(dia) as anio'), DB::raw('count(*) as total'))
                ->groupBy('anio')
                ->get();
            return response()->json($eventos);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las estadisticas de eventos', 'details' => $e->getMessage()], 500);
        }
    }


    public function getEventosPublic()
    {
        try {
            $currentMonth = date('m');
            $currentYear = date('Y');
            $eventos = Eventos::whereYear('dia', $currentYear)
                ->whereMonth('dia', $currentMonth)
                ->where('estado', 'Activo')
                ->orderBy('dia', 'asc')
                ->get();
            if ($eventos->isEmpty()) {
                return response()->json(['message' => 'No se encontraron eventos para el mes y año actual'], 404);
            }
            return response()->json($eventos);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los eventos del mes y año actual', 'details' => $e->getMessage()], 500);
        }
    }

    public function getEventosByMonth()
    {
        try {
            $eventos = Eventos::select(DB::raw('MONTH(dia) as mes'), DB::raw('count(*) as total'))
                ->groupBy('mes')
                ->get()
                ->map(function ($evento) {
                    $meses = [
                        1 => 'Enero',
                        2 => 'Febrero',
                        3 => 'Marzo',
                        4 => 'Abril',
                        5 => 'Mayo',
                        6 => 'Junio',
                        7 => 'Julio',
                        8 => 'Agosto',
                        9 => 'Septiembre',
                        10 => 'Octubre',
                        11 => 'Noviembre',
                        12 => 'Diciembre'
                    ];
                    $evento->mes_nombre = $meses[$evento->mes];
                    return $evento;
                });
            return response()->json($eventos);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las estadisticas de eventos', 'details' => $e->getMessage()], 500);
        }
    }
}
