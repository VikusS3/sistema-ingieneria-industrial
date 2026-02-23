<?php

namespace App\Http\Controllers;

use App\Imports\AlumnosInscritosImport;
use App\Models\AlumnosInscritos;
use App\Models\CantidadPostulantes;
use App\Models\Vacante;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;


class AlumnosInscritosController extends Controller

{

    private function limpiarPrograma($programa)
    {
        if (!$programa) return $programa;

        // Quitar SEMIPRESENCIAL o PRESENCIAL (case insensitive)
        $programa = preg_replace('/^(SEMIPRESENCIAL|PRESENCIAL)\s*-\s*/i', '', $programa);

        // Quitar guiones sobrantes al final
        $programa = rtrim($programa, " -");

        // Preposiciones que no deben estar en mayúsculas
        $preposiciones = ['en', 'de', 'del', 'la', 'las', 'los', 'el', 'y', 'o', 'a', 'ante', 'bajo', 'cabe', 'con', 'contra', 'durante', 'entre', 'hacia', 'para', 'por', 'según', 'sin', 'sobre', 'tras'];

        // Convertir a minúsculas y dividir en palabras
        $palabras = explode(' ', strtolower(trim($programa)));
        $resultado = [];

        foreach ($palabras as $index => $palabra) {
            // Primera palabra siempre mayúscula
            if ($index === 0) {
                $resultado[] = ucfirst($palabra);
            } else if (in_array($palabra, $preposiciones)) {
                $resultado[] = $palabra;
            } else {
                $resultado[] = ucfirst($palabra);
            }
        }

        $programa = implode(' ', $resultado);

        // Formato final: " - nombre del programa - "
        return " - " . $programa . " - ";
    }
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
                'programa' => $this->limpiarPrograma($row[2]),
                'codigo_postulante' => $row[3],
                'apellido_paterno' => $row[4],
                'apellido_materno' => $row[5],
                'nombres' => $row[6],
                'ap_casada' => $row[7],
                'nro_documento' => $row[8],
                'nro_secuencia' => $row[9],
                'telefono_fijo' => $row[10],
                'telefono_celular' => $row[11],
                'correo_electronico' => $row[12],
                'fecha_nacimiento' => $row[13],
                'pais' => $row[14],
                'sexo' => $row[15],
                'estado_civil' => $row[16],
                'domicilio' => $row[17],
                'bachiller' => $row[18],
                'universidad_bachiller' => $row[19],
                'año_bachiller' => $row[20],
                'magister' => $row[21],
                'universidad_magister' => $row[22],
                'año_magister' => $row[23],
                'centro_laboral' => $row[24],
                'cargo_actual' => $row[25],
                'año_cargo' => $row[26],
                'fecha_hora_inscripcion' => $row[27],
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
        $alumnosInscritos = AlumnosInscritos::orderByRaw("SUBSTRING_INDEX(semestre, '-', 1) DESC, SUBSTRING_INDEX(semestre, '-', -1) DESC")->get();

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

    public function deletePostulantesPorSemestre($semestre)
    {
        $cantidadPostulantes = CantidadPostulantes::where('nombre', $semestre)->first();

        if (!$cantidadPostulantes) {
            return response()->json(['message' => 'No hay registros de cantidad de postulantes.']);
        }

        $cantiadaPostulantesSemestre = AlumnosInscritos::where('semestre', $semestre);
        $cantiadaPostulantesSemestre->delete();
        $cantidadPostulantes->delete();

        return response()->json(['message' => 'Todos los postulantes del semestre han sido eliminados.']);
    }

    /*
        Estadisticas de alumnos inscritos generales
    */

    public function cantidadPorPrograma()
    {
        $cantidadPorPrograma = AlumnosInscritos::select('programa')
            ->selectRaw('count(*) as cantidad')
            ->groupBy('programa')
            ->orderBy('programa', 'asc')
            ->get()
            ->map(function ($item) {
                $item->programa = preg_replace('/[^A-Z]/', '', $item->programa);
                return $item;
            });

        return response()->json($cantidadPorPrograma);
    }

    public function cantidadPorSexo()
    {
        $cantidadPorSexo = AlumnosInscritos::select('sexo')
            ->selectRaw('count(*) as cantidad')
            ->groupBy('sexo')
            ->get();

        return response()->json($cantidadPorSexo);
    }

    public function cantidadPorEstadoCivil()
    {
        $cantidadPorEstadoCivil = AlumnosInscritos::select('estado_civil')
            ->selectRaw('count(*) as cantidad')
            ->groupBy('estado_civil')
            ->get();

        return response()->json($cantidadPorEstadoCivil);
    }

    public function cantidadPorDiscapacidad()
    {
        $cantidadPorDiscapacidad = AlumnosInscritos::select('discapacidad')
            ->selectRaw('count(*) as cantidad')
            ->groupBy('discapacidad')
            ->get();

        return response()->json($cantidadPorDiscapacidad);
    }

    public function cantidadPorPais()
    {
        $cantidadPorPais = AlumnosInscritos::select('pais')
            ->selectRaw('count(*) as cantidad')
            ->groupBy('pais')
            ->get();

        return response()->json($cantidadPorPais);
    }

    public function edadPromedio()
    {
        $edadPromedio = AlumnosInscritos::selectRaw('AVG(YEAR(CURDATE()) - YEAR(fecha_nacimiento)) as edad_promedio')
            ->first();

        return response()->json($edadPromedio);
    }

    public function distribucionPorEdad()
    {
        $edades = AlumnosInscritos::selectRaw('
        CASE 
            WHEN YEAR(CURDATE()) - YEAR(fecha_nacimiento) < 25 THEN "Menos de 25"
            WHEN YEAR(CURDATE()) - YEAR(fecha_nacimiento) BETWEEN 25 AND 30 THEN "25-30"
            WHEN YEAR(CURDATE()) - YEAR(fecha_nacimiento) BETWEEN 31 AND 40 THEN "31-40"
            ELSE "Más de 40"
        END as rango_edad, COUNT(*) as total')
            ->groupBy('rango_edad')
            ->get();

        return response()->json($edades);
    }

    public function cantidadPorSemestre()
    {
        $cantidadPorSemestre = CantidadPostulantes::select('nombre', 'cantidad_registros')
            ->orderByRaw("SUBSTRING_INDEX(nombre, '-', 1) ASC, SUBSTRING_INDEX(nombre, '-', -1) ASC")
            ->get();

        if ($cantidadPorSemestre->isEmpty()) {
            return response()->json(['message' => 'No hay registros de cantidad de postulantes.']);
        }

        return response()->json($cantidadPorSemestre);
    }

    /*Estadisticas de postulantes por semestre */
    public function cantidadPorProgramaSemestre($semestre)
    {
        $cantidadPorPrograma = AlumnosInscritos::select('programa')
            ->selectRaw('count(*) as cantidad')
            ->where('semestre', $semestre)
            ->groupBy('programa')
            ->get()
            ->map(function ($item) {
                $item->programa = preg_replace('/[^A-Z]/', '', $item->programa);
                return $item;
            });

        return response()->json($cantidadPorPrograma);
    }

    public function cantidadPorSexoSemestre($semestre)
    {
        $cantidadPorSexo = AlumnosInscritos::select('sexo')
            ->selectRaw('count(*) as cantidad')
            ->where('semestre', $semestre)
            ->groupBy('sexo')
            ->get();

        return response()->json($cantidadPorSexo);
    }

    public function cantidadPorEstadoCivilSemestre($semestre)
    {
        $cantidadPorEstadoCivil = AlumnosInscritos::select('estado_civil')
            ->selectRaw('count(*) as cantidad')
            ->where('semestre', $semestre)
            ->groupBy('estado_civil')
            ->get();

        return response()->json($cantidadPorEstadoCivil);
    }

    public function cantidadPorDiscapacidadSemestre($semestre)
    {
        $cantidadPorDiscapacidad = AlumnosInscritos::select('discapacidad')
            ->selectRaw('count(*) as cantidad')
            ->where('semestre', $semestre)
            ->groupBy('discapacidad')
            ->get();

        return response()->json($cantidadPorDiscapacidad);
    }

    public function cantidadPorPaisSemestre($semestre)
    {
        $cantidadPorPais = AlumnosInscritos::select('pais')
            ->selectRaw('count(*) as cantidad')
            ->where('semestre', $semestre)
            ->groupBy('pais')
            ->get();

        return response()->json($cantidadPorPais);
    }

    public function edadPromedioSemestre($semestre)
    {
        $edadPromedio = AlumnosInscritos::selectRaw('AVG(YEAR(CURDATE()) - YEAR(fecha_nacimiento)) as edad_promedio')
            ->where('semestre', $semestre)
            ->first();

        return response()->json($edadPromedio);
    }

    public function totalInscritosSemestre($semestre)
    {
        $totalInscritos = AlumnosInscritos::where('semestre', $semestre)->count();

        return response()->json(['total_inscritos' => $totalInscritos]);
    }

    public function distribucionPorEdadSemestre($semestre)
    {
        $edades = AlumnosInscritos::selectRaw('
        CASE 
            WHEN YEAR(CURDATE()) - YEAR(fecha_nacimiento) < 25 THEN "Menos de 25"
            WHEN YEAR(CURDATE()) - YEAR(fecha_nacimiento) BETWEEN 25 AND 30 THEN "25-30"
            WHEN YEAR(CURDATE()) - YEAR(fecha_nacimiento) BETWEEN 31 AND 40 THEN "31-40"
            ELSE "Más de 40"
        END as rango_edad, COUNT(*) as total')
            ->where('semestre', $semestre)
            ->groupBy('rango_edad')
            ->get();

        return response()->json($edades);
    }

    /* Nuevas estadisticas */
    //Puede ser que se agreguen al sistema o no 👀
    public function distribucionPorAnioBachiller($semestre)
    {
        $promedioBachiller = AlumnosInscritos::where('semestre', $semestre)
            ->whereNotNull('año_bachiller')
            ->avg('año_bachiller');
        $promedioMagister = AlumnosInscritos::where('semestre', $semestre)
            ->where('año_magister', '!=', 0)
            ->avg('año_magister');

        return response()->json([
            'promedio_año_bachiller' => round($promedioBachiller),
            'promedio_año_magister' => round($promedioMagister)
        ]);
    }

    public function edadPromedioPorPrograma($semestre)
    {
        $edadPromedioPorPrograma = AlumnosInscritos::select('programa')
            ->selectRaw('ROUND(AVG(YEAR(CURDATE()) - YEAR(fecha_nacimiento)), 2) as edad_promedio')
            ->where('semestre', $semestre)
            ->groupBy('programa')
            ->get()
            ->map(function ($item) {
                $item->programa = preg_replace('/[^A-Z]/', '', $item->programa);
                return $item;
            });

        return response()->json($edadPromedioPorPrograma);
    }

    public function tendenciaUltimosAnios()
    {
        $inscripcionesPorAño = AlumnosInscritos::selectRaw('YEAR(fecha_hora_inscripcion) as año, COUNT(*) as cantidad')
            ->groupBy('año')
            ->orderBy('año', 'asc')
            ->get();

        return $inscripcionesPorAño;
    }

    public function tendenciaDeCrecimientoPrograma()
    {
        $crecimientoProgramas = AlumnosInscritos::select('programa', 'semestre')
            ->groupBy('programa', 'semestre')
            ->selectRaw('COUNT(*) as cantidad_inscritos')
            ->orderBy('programa')
            ->orderBy('semestre')
            ->get()
            ->map(function ($item) {
                $item->programa = preg_replace('/[^A-Z]/', '', $item->programa);
                return $item;
            });

        return $crecimientoProgramas;
    }

    /* Fin de nuevas estadisticas */

    public function tasaCumplimientoVacantes($semestre)
    {
        $reporte = AlumnosInscritos::select('programa')
            ->selectRaw('TRIM(BOTH " -" FROM programa) as programa, COUNT(*) as total_postulantes')
            ->where('semestre', $semestre)
            ->groupBy('programa')
            ->get();

        $reporte = $reporte->map(function ($item) {
            $programaLimpio = preg_replace('/\s*-\s*$/', '', trim($item->programa));
            $vacantes = Vacante::where('programa', $programaLimpio)->first();
            $vacantesDisponibles = $vacantes ? $vacantes->vacantes_disponibles : 0;
            $porcentaje = $vacantesDisponibles > 0 ? ($item->total_postulantes / $vacantesDisponibles) * 100 : 0;

            return [
                'programa' => $programaLimpio,
                'total_postulantes' => $item->total_postulantes,
                'vacantes' => $vacantesDisponibles,
                'porcentaje_cumplimiento' => round($porcentaje, 2) . '%',
            ];
        });

        return response()->json($reporte);
    }

    public function estadisticasInscripciones($semestre)
    {
        $inscripciones = AlumnosInscritos::selectRaw('DATE(fecha_hora_inscripcion) as fecha, COUNT(*) as cantidad')
            ->where('semestre', $semestre)
            ->groupBy('fecha')
            ->orderBy('fecha', 'ASC')
            ->get();

        return response()->json($inscripciones);
    }

    public function estadisticasInscripcionesUniversidad($semestre)
    {
        $inscripciones = AlumnosInscritos::selectRaw('IFNULL(universidad_bachiller, "Sin especificar") as universidad_bachiller, COUNT(*) as cantidad')
            ->where('semestre', $semestre)
            ->groupBy('universidad_bachiller')
            ->get()
            ->map(function ($item) {
                $item->universidad_bachiller = $this->generarAbreviatura($item->universidad_bachiller);
                return $item;
            });

        return response()->json($inscripciones);
    }

    /**
     * Genera una abreviatura automática a partir del nombre de la universidad.
     */
    private function generarAbreviatura($nombre)
    {
        if ($nombre === "Sin especificar") {
            return "S/E";
        }

        // Palabras que se ignoran en la abreviatura
        $excluir = ['de', 'del', 'la', 'las', 'los', 'el', 'y'];

        // Dividir el nombre en palabras y filtrar las no significativas
        $palabras = explode(' ', $nombre);
        $siglas = '';

        foreach ($palabras as $palabra) {
            if (!in_array(strtolower($palabra), $excluir)) {
                $siglas .= strtoupper(mb_substr($palabra, 0, 1));
            }
        }

        return $siglas;
    }
}
