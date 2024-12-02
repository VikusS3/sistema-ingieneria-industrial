<?php

namespace App\Http\Controllers;

use App\Models\Docente;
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
        $sustentaciones = Sustentaciones::with('jurado_presidente', 'jurado_examinador_1', 'jurado_examinador_2', 'asesor')->orderBy('created_at', 'desc')->orderBy('estado', 'desc')->paginate(6);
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

    public function getSustentacionesPublic()
    {
        $sustentaciones = Sustentaciones::with('jurado_presidente', 'jurado_examinador_1', 'jurado_examinador_2', 'asesor')->get();
        if ($sustentaciones->isEmpty()) {
            return response()->json(['message' => 'No se encontraron sustentaciones'], 404);
        }

        return response()->json($sustentaciones, 200);
    }


    /* Funciones para obtener estadisticas */
    public function getGradoSustentacion()
    {
        $data = Sustentaciones::select('grado_sustentar', Sustentaciones::raw('count(*) as total'))
            ->where('estado', 'Finalizado')
            ->groupBy('grado_sustentar')
            ->get();
        return response()->json($data, 200);
    }

    public function getMenciones()
    {
        $data = Sustentaciones::select('mencion', Sustentaciones::raw('count(*) as total'))
            ->where('estado', 'Finalizado')
            ->groupBy('mencion')
            ->get();
        return response()->json($data, 200);
    }

    public function getSustentacionesAnio()
    {
        $data = Sustentaciones::select(Sustentaciones::raw('YEAR(dia) as anio'), Sustentaciones::raw('count(*) as total'))
            ->where('estado', 'Finalizado')
            ->groupBy(Sustentaciones::raw('YEAR(dia)'))
            ->get();
        return response()->json($data, 200);
    }

    public function getParticipacionDocente()
    {
        try {
            $data = Sustentaciones::select('jurado_presidente', 'jurado_examinador_1', 'jurado_examinador_2', 'asesor')
                ->get()
                ->flatMap(function ($sustentacion) {
                    //? Formatear los nombres de los docentes para cada uno de los roles directamente dentro de la consulta
                    return [
                        ['docente_id' => $this->formatearNombre($sustentacion->jurado_presidente), 'rol' => 'Presidente'],
                        ['docente_id' => $this->formatearNombre($sustentacion->jurado_examinador_1), 'rol' => 'Examinador 1'],
                        ['docente_id' => $this->formatearNombre($sustentacion->jurado_examinador_2), 'rol' => 'Examinador 2'],
                        ['docente_id' => $this->formatearNombre($sustentacion->asesor), 'rol' => 'Asesor'],
                    ];
                })
                ->groupBy('docente_id') // Agrupar por docente
                ->map(function ($roles) {
                    return [
                        'docente_id' => $roles->first()['docente_id'], // Nombre formateado del docente
                        'presidente' => $roles->where('rol', 'Presidente')->count(),
                        'examinador_1' => $roles->where('rol', 'Examinador 1')->count(),
                        'examinador_2' => $roles->where('rol', 'Examinador 2')->count(),
                        'asesor' => $roles->where('rol', 'Asesor')->count(),
                    ];
                })
                ->values(); // Obtener los valores sin claves numéricas


            return response()->json($data, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    private function formatearNombre($docente_id)
    {
        // Buscar al docente por su ID
        $docente = Docente::find($docente_id);

        // Verificar si el docente existe
        if (!$docente) {
            return 'Desconocido'; // En caso de que el docente no exista
        }

        // Eliminar prefijos Dr. o Mg. del nombre
        $nombre = preg_replace('/^(Dr\.|Mg\.)\s*/', '', $docente->nombre);

        $nombres = explode(' ', $nombre); // Obtiene el primer nombre
        $primerNombre = $nombres[0]; // Primer nombre

        // Obtiene las iniciales de los apellidos
        $apellidos = explode(' ', $docente->apellido);
        $iniciales = strtoupper(substr($apellidos[0], 0, 1)) . '.'; // Primera letra del primer apellido

        if (count($apellidos) > 1) {
            $iniciales .= strtoupper(substr($apellidos[1], 0, 1)) . '.'; // Primera letra del segundo apellido, si existe
        }

        return $primerNombre . ' ' . $iniciales; // Devuelve el nombre formateado
    }
}
