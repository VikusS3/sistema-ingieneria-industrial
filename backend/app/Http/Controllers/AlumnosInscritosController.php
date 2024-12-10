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

        // Truncate the table before importing new data
        // AlumnosInscritos::truncate();

        // Importar los registros desde el archivo
        Excel::import(new AlumnosInscritosImport($request->semestre), $request->file('archivo'));

        // Contar la cantidad de registros después de la importación
        $cantidadRegistros = AlumnosInscritos::count();

        // Actualizar o crear el registro en la tabla CantidadPostulantes
        CantidadPostulantes::updateOrCreate(
            ['nombre' => $request->semestre],
            ['cantidad_registros' => $cantidadRegistros]
        );

        return response()->json(['message' => 'Archivo de alumnos inscritos importado exitosamente.']);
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

        $request->validate([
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
        ]);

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
}
