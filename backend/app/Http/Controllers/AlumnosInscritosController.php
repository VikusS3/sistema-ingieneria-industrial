<?php

namespace App\Http\Controllers;

use App\Imports\AlumnosInscritosImport;
use App\Models\AlumnosInscritos;
use App\Models\CantidadPostulantes;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;


class AlumnosInscritosController extends Controller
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
        $import = new AlumnosInscritosImport($semestre);
        $data = Excel::toArray($import, $file); // Obtén los datos como un array

        $importados = 0;

        foreach ($data[0] as $index => $row) {
            // Saltar filas innecesarias, si es el caso
            if ($index <= 4) {
                continue; // Omite las primeras 5 filas
            }

            $record = [
                'nro' => $row[0],
                'facultad' => $row[1],
                'programa' => $row[2],
                'codigo_postulante' => $row[3],
                'apellido_paterno' => $row[4],
                'apellido_materno' => $row[5],
                'nombres' => $row[6],
                'nro_documento' => $row[7],
                'nro_secuencia' => $row[8],
                'telefono_fijo' => $row[9],
                'telefono_celular' => $row[10],
                'correo_electronico' => $row[11],
                'fecha_nacimiento' => $row[12],
                'pais' => $row[13],
                'sexo' => $row[14],
                'estado_civil' => $row[15],
                'domicilio' => $row[16],
                'bachiller' => $row[17],
                'universidad_bachiller' => $row[18],
                'año_bachiller' => $row[19],
                'magister' => $row[20],
                'universidad_magister' => $row[21],
                'año_magister' => $row[22],
                'centro_laboral' => $row[23],
                'cargo_actual' => $row[24],
                'año_cargo' => $row[25],
                'fecha_hora_inscripcion' => $row[26],
                'ap_casada' => $row[27],
                'discapacidad' => $row[28],
                'tipo_discapacidad' => $row[29],
            ];

            // Actualiza o crea según el semestre y el código del postulante
            $existingRecord = AlumnosInscritos::where('codigo_postulante', $row[3])
                ->where('semestre', $semestre)
                ->first();

            if ($existingRecord) {
                $existingRecord->update($record);
            } else {
                $record['semestre'] = $semestre; // Añade el semestre al nuevo registro
                AlumnosInscritos::create($record);
                $importados++;
            }
        }

        // Contar la cantidad de registros del semestre actual
        $cantidadRegistros = AlumnosInscritos::where('semestre', $semestre)->count();

        // Actualizar o crear el registro en la tabla CantidadPostulantes
        CantidadPostulantes::updateOrCreate(
            ['nombre' => $semestre],
            ['cantidad_registros' => $cantidadRegistros]
        );

        return response()->json([
            'message' => 'Archivo de alumnos inscritos importado exitosamente.',
            'nuevos_registros' => $importados,
            'total_registros_semestre' => $cantidadRegistros,
        ]);
    }


    public function index()
    {
        //paginado de 10 en 10
        $alumnosInscritos = AlumnosInscritos::all();

        if ($alumnosInscritos->isEmpty()) {
            return response()->json(['message' => 'No hay alumnos inscritos.']);
        }

        return response()->json($alumnosInscritos);
    }

    public function show($id)
    {
        $alumnoInscrito = AlumnosInscritos::find($id);

        if (!$alumnoInscrito) {
            return response()->json(['message' => 'Alumno inscrito no encontrado.']);
        }

        return response()->json($alumnoInscrito);
    }

    public function update(Request $request, $id)
    {
        $alumnoInscrito = AlumnosInscritos::find($id);

        if (!$alumnoInscrito) {
            return response()->json(['message' => 'Alumno inscrito no encontrado.']);
        }

        $validationRules = [
            'nro' => 'required',
            'facultad' => 'required',
            'programa' => 'required',
            'codigo_postulante' => 'required',
            'apellido_paterno' => 'required',
            'apellido_materno' => 'required',
            'nombres' => 'required',
            'nro_documento' => 'required',
            'nro_secuencia' => 'required',
            'telefono_fijo' => 'required',
            'telefono_celular' => 'required',
            'correo_electronico' => 'required',
            'fecha_nacimiento' => 'required',
            'pais' => 'required',
            'sexo' => 'required',
            'estado_civil' => 'required',
            'domicilio' => 'required',
            'bachiller' => 'required',
            'universidad_bachiller' => 'required',
            'año_bachiller' => 'required',
            'magister' => 'required',
            'universidad_magister' => 'required',
            'año_magister' => 'required',
            'centro_laboral' => 'required',
            'cargo_actual' => 'required',
            'año_cargo' => 'required',
            'fecha_hora_inscripcion' => 'required',
            'ap_casada' => 'required',
            'discapacidad' => 'required',
            'tipo_discapacidad' => 'required',
        ];

        $request->validate($validationRules);
        $alumnoInscrito->update($request->all());

        return response()->json(['message' => 'Alumno inscrito actualizado exitosamente.']);
    }

    public function delete($id)
    {
        $alumnoInscrito = AlumnosInscritos::find($id);

        if (!$alumnoInscrito) {
            return response()->json(['message' => 'Alumno inscrito no encontrado.']);
        }

        $alumnoInscrito->delete();

        return response()->json(['message' => 'Alumno inscrito eliminado exitosamente.']);
    }

    public function deleteAll()
    {
        AlumnosInscritos::truncate();

        return response()->json(['message' => 'Todos los alumnos inscritos han sido eliminados.']);
    }

    /*
        Estadisticas de alumnos inscritos
    */

    public function cantidadPorPrograma()
    {
        $cantidadPorPrograma = AlumnosInscritos::select('programa')
            ->selectRaw('count(*) as cantidad')
            ->groupBy('programa')
            ->get()
            ->map(function ($item) {
                $item->programa = preg_replace('/[^A-Z]/', '', $item->programa);
                return $item;
            });

        return response()->json($cantidadPorPrograma);
    }


    public function cantidadPorSemestre()
    {
        $cantidadPorSemestre = CantidadPostulantes::select('nombre', 'cantidad_registros')->get();

        if ($cantidadPorSemestre->isEmpty()) {
            return response()->json(['message' => 'No hay registros de cantidad de postulantes.']);
        }

        return response()->json($cantidadPorSemestre);
    }
}
