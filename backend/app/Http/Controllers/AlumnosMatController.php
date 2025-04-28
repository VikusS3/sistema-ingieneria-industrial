<?php

namespace App\Http\Controllers;

use App\Imports\AlumnosMatImport;
use App\Models\AlumnosMat;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;

class AlumnosMatController extends Controller
{
    public function importar(Request $request)
    {
        $request->validate([
            'archivo' => 'required|mimes:xlsx,xls,csv|max:2048',
            'cod_maestria' => 'required',
        ]);

        $cod_maestria = $request->cod_maestria;
        $file = $request->file('archivo');

        //Importar los registros desde el archivo 
        $import = new AlumnosMatImport($cod_maestria);
        $data = Excel::toArray($import, $file); // Obtén los datos como un array

        $importados = 0;
        foreach ($data[0] as $index => $row) {
            // Saltar las dos primeras filas
            if ($index < 1) {
                continue; // Omite la primera filas
            }

            $record = [
                'cod_alumno' => $row[0],
                'ape_paterno' => $row[1],
                'ape_materno' => $row[2],
                'nom_alumno' => $row[3],
                'anio_ingreso' => $row[4],
                'cod_semestre' => $row[5],
                'cod_plan' => $row[6],
                'cod_especialidad' => $row[7],
                'cod_asignatura' => $row[8],
                'cod_seccion' => $row[9],
                'num_ciclo_ano_asig' => $row[10],
                'cod_grupo' => $row[11],
                'cod_aula' => $row[12],
                'cod_maestria' => $cod_maestria,
                'des_asignatura' => $row[13],
                'num_creditaje' => $row[14],
                'mod_user' => $row[15],
                'mod_fecha' => $row[16],
                'rep_plan_actual' => $row[17],
                'sede_alumno' => $row[18],
                'rep_x_equiv' => $row[19],
                'coe_alumno' => $row[20]
            ];

            // Actualiza o crea según el semestre y el documento de matriculados
            AlumnosMat::updateOrCreate(
                [
                    'cod_alumno' => $record['cod_alumno'],
                    'cod_maestria' => $record['cod_maestria'],
                    'cod_asignatura' => $record['cod_asignatura'],
                    'cod_semestre' => $record['cod_semestre']
                ],

                $record
            );
            $importados++;
        }
        return response()->json([
            'message' => 'Importación exitosa',
            'importados' => $importados,
        ]);
    }

    public function index()
    {
        // Obtener los registros de la base de datos
        $alumnos = AlumnosMat::all();

        // Agrupar los registros por cod_alumno
        $alumnosAgrupados = $alumnos->groupBy('cod_alumno')->map(function ($grupo) {
            return [
                'cod_alumno' => $grupo->first()->cod_alumno,
                'ape_paterno' => $grupo->first()->ape_paterno,
                'ape_materno' => $grupo->first()->ape_materno,
                'nom_alumno' => $grupo->first()->nom_alumno,
                'anio_ingreso' => $grupo->first()->anio_ingreso,
                'cod_semestre' => $grupo->first()->cod_semestre,
                'cod_plan' => $grupo->first()->cod_plan,
                'cod_especialidad' => $grupo->first()->cod_especialidad,
                'cod_seccion' => $grupo->first()->cod_seccion,
                'num_ciclo_ano_asig' => $grupo->first()->num_ciclo_ano_asig,
                'cod_grupo' => $grupo->first()->cod_grupo,
                'cod_aula' => $grupo->first()->cod_aula,
                'cod_maestria' => $grupo->first()->cod_maestria,
                'num_creditaje' => $grupo->first()->num_creditaje,
                'mod_user' => $grupo->first()->mod_user,
                'mod_fecha' => $grupo->first()->mod_fecha,
                'rep_plan_actual' => $grupo->first()->rep_plan_actual,
                'sede_alumno' => $grupo->first()->sede_alumno,
                'rep_x_equiv' => $grupo->first()->rep_x_equiv,
                'coe_alumno' => $grupo->first()->coe_alumno,
                'correo_alumno' => $grupo->first()->coe_alumno,
                // Concatenar todos los cursos de este alumno
                'des_asignaturas' => $grupo->pluck('des_asignatura')->implode(', ')
            ];
        });

        // Devolver los datos agrupados como respuesta JSON
        return response()->json($alumnosAgrupados);
    }

    public function deleteAlumnosMat(Request $request)
    {
        $cod_maestria = $request->cod_maestria;

        // Eliminar los registros del semestre especificado
        AlumnosMat::where('cod_maestria', $cod_maestria)->delete();

        return response()->json(['message' => 'Registros eliminados con éxito.']);
    }
}
