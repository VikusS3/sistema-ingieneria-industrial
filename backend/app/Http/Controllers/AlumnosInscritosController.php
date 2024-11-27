<?php

namespace App\Http\Controllers;

use App\Imports\AlumnosInscritosImport;
use App\Models\AlumnosInscritos;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;


class AlumnosInscritosController extends Controller
{
    public function importar(Request $request)
    {
        $request->validate([
            'archivo' => 'required|mimes:xlsx,xls,csv|max:2048',
        ]);

        // Truncate the table before importing new data
        AlumnosInscritos::truncate();

        Excel::import(new AlumnosInscritosImport, $request->file('archivo'));

        return response()->json(['message' => 'Archivo de alumnos inscritos importado exitosamente.']);
    }

    public function index()
    {
        //paginado de 10 en 10
        $alumnosInscritos = AlumnosInscritos::paginate(10);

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
