<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\AlumnosMatriculados;
use App\Imports\AlumnosMatriculadosImport;
use Maatwebsite\Excel\Facades\Excel;

class AlumnosMatriculadosController extends Controller
{
    public function importar(Request $request)
    {
        $request->validate([
            'archivo' => 'required|mimes:xlsx,xls,csv|max:2048',
            'semestre' => 'required',
        ]);

        $semestre = $request->semestre;
        $file = $request->file('archivo');

        // Importar los registros desde el archivo
        $import = new AlumnosMatriculadosImport($semestre);
        $data = Excel::toArray($import, $file); // Obtén los datos como un array

        $importados = 0;

        foreach ($data[0] as $index => $row) {
            // Saltar las dos primeras filas
            if ($index < 2) {
                continue; // Omite las dos primeras filas
            }

            $record = [
                'codigo_sm' => $row[0],
                'dni' => $row[1],
                'alumno' => $row[2],
                'programa' => $row[3],
                'curso' => $row[4],
                'course1' => $row[5],
                'course2' => $row[6],
                'course3' => $row[7],
                'course4' => $row[8],
                'fecha_solicitud' => $row[9],
            ];

            // Actualiza o crea según el semestre y el 
            // documento del postulante
            $existingRecord = AlumnosMatriculados::where('codigo_sm', $row[0])
                ->where('semestre', $semestre)
                ->first();

            if ($existingRecord) {
                $existingRecord->update($record);
            } else {
                $record['semestre'] = $semestre; // Añade el semestre al nuevo registro
                AlumnosMatriculados::create($record);
                $importados++;
            }
        }

        return response()->json([
            'message' => 'Importación completada',
            'importados' => $importados,
        ]);
    }

    public function index()
    {
        $alumnosMatriculados = AlumnosMatriculados::orderByRaw("SUBSTRING_INDEX(semestre, '-', 1) DESC, SUBSTRING_INDEX(semestre, '-', -1) DESC")->get();

        if ($alumnosMatriculados->isEmpty()) {
            return response()->json(['message' => 'No hay alumnos inscritos.']);
        }

        return response()->json($alumnosMatriculados);
    }

    public function deleteAlumnosMatriculadosPorSemestre(Request $request)
    {
        $semestre = $request->semestre;

        // Eliminar los registros del semestre especificado
        AlumnosMatriculados::where('semestre', $semestre)->delete();

        return response()->json([
            'message' => 'Registros eliminados correctamente',
        ]);
    }
}
