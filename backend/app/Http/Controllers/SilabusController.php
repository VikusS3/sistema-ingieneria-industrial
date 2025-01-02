<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Silabus;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class SilabusController extends Controller
{
    // Obtener todos los silabus
    public function index()
    {
        $silabus = Silabus::with('docente', 'programa', 'curso', 'semestre')->orderBy('created_at', 'desc')->paginate(5);
        if ($silabus->isEmpty()) {
            return response()->json(['message' => 'No se encontraron silabus.'], 404);
        }
        $silabus->getCollection()->transform(function ($silabu) {
            $silabu->pdf_url = asset('storage/' . $silabu->pdf_path);
            return $silabu;
        });

        return response()->json([
            'data' => $silabus,
        ]);
    }

    public function getSilabusForUser()
    {
        $silabus = Silabus::with('docente', 'programa', 'curso', 'semestre')->orderBy('created_at', 'desc')->get();
        if ($silabus->isEmpty()) {
            return response()->json(['message' => 'No se encontraron silabus.'], 404);
        }
        $silabus->transform(function ($silabu) {
            $silabu->pdf_url = asset('storage/' . $silabu->pdf_path);
            return $silabu;
        });

        return response()->json($silabus);
    }

    // Obtener un silabus por ID
    public function show($id)
    {
        $silabu = Silabus::with('docente', 'programa', 'curso', 'semestre')->find($id);

        if (!$silabu) {
            return response()->json(['message' => 'Silabus no encontrado'], 404);
        }

        return response()->json([
            'data' => $silabu,
            'pdf_url' => asset('storage/' . $silabu->pdf_path),
        ]);
    }

    // Crear un nuevo silabus
    public function store(Request $request)
    {
        try {
            $request->validate([
                'id_docente' => 'required|exists:docentes,id_docente',
                'id_programa' => 'required|exists:programas,id_programa',
                'id_curso' => 'required|exists:cursos,id_curso',
                'id_semestre' => 'required|exists:semestres,id_semestre',
                'pdf' => 'file|mimes:pdf|max:2048', // Máximo de 2 MB
                'entregado' => 'boolean',
            ]);

            // Guardar el archivo PDF
            $path = $request->file('pdf') ? $request->file('pdf')->store('silabus', 'public') : '';

            $silabu = Silabus::create([
                'id_docente' => $request->id_docente,
                'id_programa' => $request->id_programa,
                'id_curso' => $request->id_curso,
                'id_semestre' => $request->id_semestre,
                'pdf_path' => $path,
                'entregado' => $request->entregado ?? false,
            ]);

            return response()->json([
                'message' => 'Silabus creado exitosamente',
                'data' => $silabu,
                'pdf_url' => $path ? asset('storage/' . $path) : '',
            ], 201);
        } catch (\Exception $e) {
            Log::error($e->getMessage());
            return response()->json(['message' => 'Error al crear el silabus'], 500);
        }
    }

    // Actualizar un silabus
    public function update(Request $request, string $id)
    {
        // Paso 1: Validar la solicitud
        $validatedData = $request->validate([
            'id_docente' => 'sometimes|required|exists:docentes,id_docente',
            'id_programa' => 'sometimes|required|exists:programas,id_programa',
            'id_curso' => 'sometimes|required|exists:cursos,id_curso',
            'id_semestre' => 'sometimes|required|exists:semestres,id_semestre',
            'entregado' => 'sometimes|required|boolean',
        ]);

        // Paso 2: Buscar el registro
        $silabus = Silabus::find($id);
        if (!$silabus) {
            return response()->json(['message' => 'Silabus no encontrado'], 404);
        }

        // Paso 3: Actualizar el registro sin afectar el PDF
        $silabus->update(array_filter($validatedData)); // Filtra solo los datos que están presentes

        // Paso 4: Devolver una respuesta
        return response()->json([
            'message' => 'Silabus actualizado correctamente',
            'data' => $silabus,
            'pdf_url' => asset('storage/' . $silabus->pdf_path),
        ], 200);
    }

    public function updatePdf(Request $request, string $id)
    {
        // Paso 1: Validar la solicitud
        $request->validate([
            'pdf' => 'required|file|mimes:pdf|max:2048', // Máximo de 2 MB
        ]);

        // Paso 2: Buscar el registro
        $silabus = Silabus::find($id);
        if (!$silabus) {
            return response()->json(['message' => 'Silabus no encontrado'], 404);
        }

        // Paso 3: Eliminar el archivo PDF anterior
        if ($silabus->pdf_path && Storage::disk('public')->exists($silabus->pdf_path)) {
            Storage::disk('public')->delete($silabus->pdf_path);
        }

        // Paso 4: Guardar el nuevo archivo PDF
        $path = $request->file('pdf')->store('silabus', 'public');
        $silabus->pdf_path = $path;
        $silabus->save();

        // Paso 5: Devolver una respuesta
        return response()->json([
            'message' => 'PDF actualizado correctamente',
            'data' => $silabus,
            'pdf_url' => asset('storage/' . $silabus->pdf_path),
        ], 200);
    }


    // Eliminar un silabus
    public function destroy($id)
    {
        $silabus = Silabus::find($id);

        if (!$silabus) {
            return response()->json(['message' => 'Silabus no encontrado'], 404);
        }

        // Eliminar el archivo PDF si existe
        if ($silabus->pdf_path && Storage::disk('public')->exists($silabus->pdf_path)) {
            Storage::disk('public')->delete($silabus->pdf_path);
        }

        $silabus->delete();

        return response()->json(['message' => 'Silabus eliminado exitosamente'], 200);
    }

    /*¨
        **Estadisitcas para los silabus
    */

    public function getEntregadosPorSemestre()
    {
        try {
            $result = DB::table('silabus')
                ->join('semestres', 'silabus.id_semestre', '=', 'semestres.id_semestre')
                ->select('semestres.nombre as semestre', DB::raw('count(*) as cantidad'))
                ->groupBy('semestres.nombre')
                ->get();

            return response()->json($result);
        } catch (\Exception $e) {
            Log::error($e->getMessage());
            return response()->json(['message' => 'Error al obtener las estadísticas'], 500);
        }
    }


    public function getEntregadosPorPrograma()
    {
        try {
            $result = DB::table('silabus')
                ->join('programas', 'silabus.id_programa', '=', 'programas.id_programa')
                ->select('programas.codigo as programa', DB::raw('count(*) as cantidad'))
                ->groupBy('programas.codigo')
                ->get();

            return response()->json($result);
        } catch (\Exception $e) {
            Log::error($e->getMessage());
            return response()->json(['message' => 'Error al obtener las estadísticas'], 500);
        }
    }
}
