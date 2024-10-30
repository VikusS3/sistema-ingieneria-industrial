<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Silabus;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class SilabusController extends Controller
{
    // Obtener todos los silabus
    public function index()
    {
        $silabus = Silabus::all()->paginate(6);
        if ($silabus->isEmpty()) {
            return response()->json(['message' => 'No se encontraron silabus.'], 404);
        }
        return response()->json($silabus, 200);
    }

    // Obtener un silabus por ID
    public function show($id)
    {
        $silabu = Silabus::find($id);

        if (!$silabu) {
            return response()->json(['message' => 'Silabus no encontrado'], 404);
        }

        return response()->json($silabu, 200);
    }

    // Crear un nuevo silabus
    public function store(Request $request)
    {
        $request->validate([
            'id_docente' => 'required|exists:docentes,id_docente',
            'id_programa' => 'required|exists:programas,id_programa',
            'id_curso' => 'required|exists:cursos,id_curso',
            'id_semestre' => 'required|exists:semestres,id_semestre',
            'pdf' => 'required|file|mimes:pdf|max:2048', // Máximo de 2 MB
            'entregado' => 'boolean',
        ]);

        // Guardar el archivo PDF
        $path = $request->file('pdf')->store('silabus', 'public');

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
            'pdf_url' => asset('storage/' . $silabu->pdf_path),
        ], 201);
    }

    // Actualizar un silabus
    public function update(Request $request, string $id)
    {
        Log::info($request->all()); // Verificar que se reciban los datos
        $silabus = Silabus::find($id);
        Log::info($silabus); // Verificar que se encuentre el silabus
        if (!$silabus) {
            return response()->json(['message' => 'Silabus no encontrado'], 404);
        }

        // Validación
        Log::info('Datos recibidos en la actualización:', $request->all());

        $request->validate([
            'id_programa' => 'sometimes|required|exists:programas,id_programa',
            'id_curso' => 'sometimes|required|exists:cursos,id_curso',
            'id_semestre' => 'sometimes|required|exists:semestres,id_semestre',
            'id_docente' => 'sometimes|required|exists:docentes,id_docente',
            'pdf' => 'sometimes|file|mimes:pdf,doc,docx|max:2048',
            'entregado' => 'sometimes|boolean',
        ]);

        Log::info('Datos validados:', $request->all());

        // Actualizar el archivo PDF si se envió uno nuevo
        if ($request->hasFile('pdf')) {
            if ($silabus->pdf_path && Storage::disk('public')->exists($silabus->pdf_path)) {
                Storage::disk('public')->delete($silabus->pdf_path);
            }
            $silabus->pdf_path = $request->file('pdf')->store('silabus', 'public');
        }

        // Actualizar otros campos
        $silabus->id_docente = $request->input('id_docente', $silabus->id_docente);
        $silabus->id_semestre = $request->input('id_semestre', $silabus->id_semestre);
        $silabus->id_programa = $request->input('id_programa', $silabus->id_programa);
        $silabus->id_curso = $request->input('id_curso', $silabus->id_curso);
        $silabus->entregado = $request->input('entregado', $silabus->entregado);

        // Guardar cambios
        try {
            $silabus->save();
            Log::info('Silabus actualizado exitosamente', ['id' => $silabus->id]);
        } catch (\Exception $e) {
            Log::error('Error al actualizar el silabus: ' . $e->getMessage());
            return response()->json(['error' => 'Error al actualizar el silabus'], 500);
        }

        return response()->json([
            'message' => 'Silabus actualizado exitosamente',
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
}
