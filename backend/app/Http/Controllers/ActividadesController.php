<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Actividad;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ActividadesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $actividades = Actividad::orderBy('nombre_empleado')->get();

            if ($actividades->isEmpty()) {
                return response()->json(['message' => 'No se encontraron actividades.'], 404);
            }

            $actividades->transform(function ($actividad) {
                $actividad->pdf_url = $actividad->evidencia_pdf ? asset('storage/' . $actividad->evidencia_pdf) : null;

                $actividad->imagen_url = $actividad->evidencia_imagen ? asset('storage/' . $actividad->evidencia_imagen) : null;
                return $actividad;
            });

            return response()->json($actividades);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las actividades', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $actividad = Actividad::find($id);
            if (!$actividad) {
                return response()->json('Actividad no encontrada', 404);
            }

            $actividad->pdf_url = $actividad->evidencia_pdf ? asset('storage/' . $actividad->evidencia_pdf) : null;
            $actividad->imagen_url = $actividad->evidencia_imagen ? asset('storage/' . $actividad->evidencia_imagen) : null;

            return response()->json($actividad);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener la actividad', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $request->validate([
                'nombre_empleado' => 'required|string|max:255',
                'descripcion' => 'required|string',
                'fecha_actividad' => 'required|date',
                'tipo_actividad' => 'required|in:Entrega de documento,Atención al público,Gestión administrativa,Otro',
                'estado' => 'required|in:pendiente,completada,observada',
                'evidencia_pdf' => 'nullable|mimes:pdf|max:5120',
                'evidencia_imagen' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
                'evidencia_enlace' => 'nullable|url',
                'responsable_supervision' => 'nullable|string|max:255',
                'observaciones' => 'nullable|string',
            ]);

            // Subida de PDF
            $pdfPath = $request->file('evidencia_pdf')
                ? $request->file('evidencia_pdf')->store('evidencias/pdf', 'public')
                : null;

            // Subida de Imagen
            $imagePath = $request->file('evidencia_imagen')
                ? $request->file('evidencia_imagen')->store('evidencias/imagenes', 'public')
                : null;

            // Creamos manualmente la actividad
            $actividad = Actividad::create([
                'nombre_empleado' => $request->nombre_empleado,
                'descripcion' => $request->descripcion,
                'fecha_actividad' => $request->fecha_actividad,
                'tipo_actividad' => $request->tipo_actividad,
                'estado' => $request->estado,
                'evidencia_pdf' => $pdfPath,
                'evidencia_imagen' => $imagePath,
                'evidencia_enlace' => $request->evidencia_enlace,
                'responsable_supervision' => $request->responsable_supervision,
                'observaciones' => $request->observaciones,
            ]);

            return response()->json([
                'message' => 'Actividad creada correctamente',
                'data' => $actividad,
                'pdf_url' => $pdfPath ? asset('storage/' . $pdfPath) : '',
                'imagen_url' => $imagePath ? asset('storage/' . $imagePath) : '',
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error al crear la actividad',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /*
     Funcion para registrar sin pdf ni imagen
    */

    public function storeWithoutPdfOrImage(Request $request) {
        try {
            $request->validate([
                'nombre_empleado' => 'required|string|max:255',
                'descripcion' => 'required|string',
                'fecha_actividad' => 'required|date',
                'tipo_actividad' => 'required|in:Entrega de documento,Atención al público,Gestión administrativa,Otro',
                'estado' => 'required|in:pendiente,completada,observada',
                'evidencia_enlace' => 'nullable|url',
                'responsable_supervision' => 'nullable|string|max:255',
                'observaciones' => 'nullable|string',
            ]);

            // Creamos manualmente la actividad
            $actividad = Actividad::create([
                'nombre_empleado' => $request->nombre_empleado,
                'descripcion' => $request->descripcion,
                'fecha_actividad' => $request->fecha_actividad,
                'tipo_actividad' => $request->tipo_actividad,
                'estado' => $request->estado,
                'evidencia_enlace' => $request->evidencia_enlace,
                'responsable_supervision' => $request->responsable_supervision,
                'observaciones' => $request->observaciones,
            ]);

            return response()->json([
                'message' => 'Actividad creada correctamente',
                'data' => $actividad,
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error al crear la actividad',
                'error' => $e->getMessage()
            ], 500);
        }
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        try {
            $actividad = Actividad::findOrFail($id);

            // Validar solo campos normales
            $validatedData = $request->validate([
                'nombre_empleado' => 'sometimes|string|max:255',
                'descripcion' => 'sometimes|string',
                'fecha_actividad' => 'sometimes|date',
                'tipo_actividad' => 'sometimes|in:Entrega de documento,Atención al público,Gestión administrativa,Otro',
                'estado' => 'sometimes|in:pendiente,completada,observada',
                'evidencia_enlace' => 'nullable|url',
                'responsable_supervision' => 'nullable|string|max:255',
                'observaciones' => 'nullable|string',
            ]);

            // Solo actualizar campos que vienen en la request
            $actividad->update(array_filter($validatedData));

            return response()->json([
                'message' => 'Actividad actualizada correctamente',
                'data' => $actividad,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error al actualizar la actividad',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function updatePdf(Request $request, $id)
    {
        $request->validate([
            'evidencia_pdf' => 'required|mimes:pdf|max:5120',
        ]);

        $actividad = Actividad::findOrFail($id);

        if ($actividad->evidencia_pdf && Storage::disk('public')->exists($actividad->evidencia_pdf)) {
            Storage::disk('public')->delete($actividad->evidencia_pdf);
        }

        $pdfPath = $request->file('evidencia_pdf')->store('evidencias/pdf', 'public');
        $actividad->evidencia_pdf = $pdfPath;
        $actividad->save();

        return response()->json([
            'message' => 'PDF actualizado correctamente',
            'pdf_url' => asset('storage/' . $actividad->evidencia_pdf),
        ]);
    }

    public function updateImagen(Request $request, $id)
    {
        $request->validate([
            'evidencia_imagen' => 'required|image|mimes:jpeg,png,jpg,gif|max:5120',
        ]);

        $actividad = Actividad::findOrFail($id);

        if ($actividad->evidencia_imagen && Storage::disk('public')->exists($actividad->evidencia_imagen)) {
            Storage::disk('public')->delete($actividad->evidencia_imagen);
        }

        $imagePath = $request->file('evidencia_imagen')->store('evidencias/imagenes', 'public');
        $actividad->evidencia_imagen = $imagePath;
        $actividad->save();

        return response()->json([
            'message' => 'Imagen actualizada correctamente',
            'imagen_url' => asset('storage/' . $actividad->evidencia_imagen),
        ]);
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $actividad = Actividad::find($id);

        if (!$actividad) {
            return response()->json(['message' => 'Actividad no encontrada'], 404);
        }

        try {
            if ($actividad->evidencia_pdf) {
                Storage::disk('public')->delete($actividad->evidencia_pdf);
            }
            if ($actividad->evidencia_imagen) {
                Storage::disk('public')->delete($actividad->evidencia_imagen);
            }
            $actividad->delete();
            return response()->json(['message' => 'Actividad eliminada']);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al eliminar la actividad', 'details' => $e->getMessage()], 500);
        }
    }
}
