<?php

namespace App\Http\Controllers;

use App\Imports\AlumnosMatImport;
use App\Models\AlumnosMat;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Barryvdh\DomPDF\Facade\Pdf as PDF;
use Illuminate\Support\Str;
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
                // Concatenar todos los cursos y sus créditos de este alumno
                'des_asignaturas' => $grupo->map(function ($item) {
                    return $item->des_asignatura . ' (' . $item->num_creditaje . ' créditos) - Ciclo: ' . $item->num_ciclo_ano_asig;
                })->implode(', ')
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


    public function obtenerTodasAsignaturas()
    {
        $asignaturas = AlumnosMat::select('cod_asignatura', 'des_asignatura')
            ->distinct()
            ->orderBy('cod_asignatura', 'asc')
            ->pluck('cod_asignatura', 'des_asignatura')
            ->filter()
            ->map(fn($asignatura, $key) => ['value' => $asignatura, 'label' => (string) $key])
            ->values();
        return response()->json($asignaturas);
    }

    public function obtenerTodosLosMaestrias()
    {
        $maestrias = AlumnosMat::select('cod_maestria')
            ->distinct()
            ->orderBy('cod_maestria', 'asc')
            ->pluck('cod_maestria')
            ->filter()
            ->map(fn($maestria) => ['value' => $maestria, 'label' => (string) $maestria])
            ->values();

        return response()->json($maestrias);
    }

    public function obtenerTodosLosSemestres()
    {
        $semestres = AlumnosMat::select('cod_semestre')
            ->distinct()
            ->orderBy('cod_semestre')
            ->pluck('cod_semestre')
            ->filter()
            ->map(fn($semestre) => ['value' => $semestre, 'label' => (string) $semestre])
            ->values();


        return response()->json($semestres);
    }

    public function obtenerTodasLasSecciones()
    {
        $secciones = AlumnosMat::select('cod_seccion')
            ->distinct()
            ->orderBy('cod_seccion')
            ->pluck('cod_seccion')
            ->filter()
            ->map(fn($seccion) => ['value' => $seccion, 'label' => (string) $seccion])
            ->values();

        return response()->json($secciones);
    }

    public function obtenerTodosLosCiclos()
    {
        $ciclos = AlumnosMat::select('num_ciclo_ano_asig')
            ->distinct()
            ->orderBy('num_ciclo_ano_asig')
            ->pluck('num_ciclo_ano_asig')
            ->filter() // elimina valores nulos si los hay
            ->map(fn($ciclo) => ['value' => $ciclo, 'label' => (string) $ciclo])
            ->values();

        return response()->json($ciclos);
    }

    public function obtenerAsignaturasPorMaestriaYCiclo(Request $request)
    {
        $request->validate([
            'cod_maestria' => 'required|exists:alumnos_mat,cod_maestria',
            'num_ciclo_ano_asig' => 'required|integer'
        ]);

        $asignaturas = DB::table('alumnos_mat')
            ->where('cod_maestria', $request->cod_maestria)
            ->where('num_ciclo_ano_asig', $request->num_ciclo_ano_asig)
            ->select('des_asignatura', DB::raw('MIN(cod_asignatura) as cod_asignatura'))
            ->groupBy('des_asignatura')
            ->orderBy('des_asignatura')
            ->get()
            ->map(fn($asig) => [
                'value' => $asig->cod_asignatura,
                'label' => $asig->des_asignatura,
            ]);

        return response()->json($asignaturas);
    }

    public function obtenerAlumnosNombreCompleto()
    {
        $alumnos = AlumnosMat::select('cod_alumno', 'ape_paterno', 'ape_materno', 'nom_alumno')
            ->distinct()
            ->orderBy('ape_paterno')
            ->get()
            ->map(fn($alumno) => [
                'value' => $alumno->cod_alumno,
                'label' => $alumno->ape_paterno . ' ' . $alumno->ape_materno . ' ' . $alumno->nom_alumno,
            ]);

        return response()->json($alumnos);
    }


    /*
        Funciones para los reportes
    */
    public function totalAlumnosPorCurso(Request $request)
    {
        $query = AlumnosMat::query();

        if ($request->has('cod_semestre')) {
            $query->where('cod_semestre', $request->cod_semestre);
        }

        $totalPorCurso = $query->select('cod_asignatura', 'des_asignatura', DB::raw('COUNT(DISTINCT cod_alumno) as total'))
            ->groupBy('cod_asignatura', 'des_asignatura')
            ->get();

        $pdf = PDF::loadView('reportes.totalAlumnosPorCurso', [
            'totalPorCurso' => $totalPorCurso
        ]);

        //return response()->json($totalPorCurso);
        return $pdf->download('reporte-total-alumnos-por-curso.pdf');
    }

    public function obtenerAlumnosDeCurso(Request $request)
    {
        $validated = $request->validate([
            'cod_maestria' => 'required|exists:alumnos_mat,cod_maestria',
            'cod_seccion' => 'required|exists:alumnos_mat,cod_seccion',
            'cod_semestre' => 'required|exists:alumnos_mat,cod_semestre',
            'num_ciclo_ano_asig' => 'required|exists:alumnos_mat,num_ciclo_ano_asig',
            'cod_asignatura' => 'required|exists:alumnos_mat,cod_asignatura',
        ]);

        $alumnos = AlumnosMat::where('cod_maestria', $validated['cod_maestria'])
            ->where('cod_seccion', $validated['cod_seccion'])
            ->where('cod_semestre', $validated['cod_semestre'])
            ->where('num_ciclo_ano_asig', $validated['num_ciclo_ano_asig'])
            ->where('cod_asignatura', $validated['cod_asignatura'])
            ->select([
                'cod_alumno',
                'ape_paterno',
                'ape_materno',
                'nom_alumno',
                'anio_ingreso',
                'cod_maestria',
                'cod_asignatura',
                'des_asignatura', // Include the name of the subject
                'cod_seccion',
                'cod_semestre',
                'num_ciclo_ano_asig',
            ])
            ->orderBy('ape_paterno')
            ->get();

        $pdf = Pdf::loadView('reportes.alumnosCurso', [
            'alumnos' => $alumnos,
            'filtros' => $validated,
            'nombre_asignatura' => $alumnos->first()->des_asignatura ?? 'N/A', // Pass the subject name
        ]);

        return $pdf->download('reporte-alumnos-por-curso.pdf');
    }

    //funcion para obtener los cursos del alumno 
    public function obtenerCursosAlumnoPdf(Request $request)
    {
        $codAlumno = $request->cod_alumno;

        // Obtener todos los cursos
        $registros = AlumnosMat::where('cod_alumno', $codAlumno)
            ->orderBy('num_ciclo_ano_asig')
            ->get();

        if ($registros->isEmpty()) {
            return response()->json(['message' => 'No se encontraron cursos para el alumno.'], 404);
        }

        // Datos del alumno (desde el primer registro)
        $primero = $registros->first();

        $alumno = [
            'cod_alumno' => $primero->cod_alumno,
            'ape_paterno' => $primero->ape_paterno,
            'ape_materno' => $primero->ape_materno,
            'nom_alumno' => $primero->nom_alumno,
            'anio_ingreso' => $primero->anio_ingreso,
            'cod_maestria' => $primero->cod_maestria,
            'cod_semestre' => $primero->cod_semestre,
            'correo' => trim($primero->coe_alumno) ?: 'No registrado', // <- aquí usando trim
        ];


        // Limpiar datos de cursos
        $cursos = $registros->map(function ($curso) {
            return [
                'cod_asignatura' => trim($curso->cod_asignatura),
                'des_asignatura' => $curso->des_asignatura,
                'num_creditaje' => $curso->num_creditaje,
                'cod_seccion' => $curso->cod_seccion,
                'num_ciclo_ano_asig' => $curso->num_ciclo_ano_asig,
                'cod_semestre' => $curso->cod_semestre,
            ];
        });

        $pdf = PDF::loadView('reportes.fichaCursosAlumno', [
            'alumno' => $alumno,
            'cursos' => $cursos
        ]);

        return $pdf->download("reporte-ficha-cursos-alumno-{$codAlumno}.pdf");
    }

    public function obtenerAlumnosPorProgramaCicloPdf(Request $request)
    {
        $validated = $request->validate([
            'cod_maestria' => 'required|exists:alumnos_mat,cod_maestria',
            'num_ciclo_ano_asig' => 'required|exists:alumnos_mat,num_ciclo_ano_asig',
        ]);

        $alumnos = AlumnosMat::selectRaw('DISTINCT cod_alumno, ape_paterno, ape_materno, nom_alumno, anio_ingreso, cod_maestria, num_ciclo_ano_asig')
            ->where('cod_maestria', $validated['cod_maestria'])
            ->where('num_ciclo_ano_asig', $validated['num_ciclo_ano_asig'])
            ->orderBy('ape_paterno')
            ->get();

        //return response()->json($alumnos);
        $pdf = PDF::loadView('reportes.alumnosPorProgramaCiclo', [
            'alumnos' => $alumnos,
            'filtros' => $validated,
        ]);

        return $pdf->download("reporte-alumnos-por-programa-y-ciclo.pdf");
    }

    public function obtenerAlumnosPorProgramaySusCursosPdf(Request $request)
    {
        $validated = $request->validate([
            'cod_maestria' => 'required|exists:alumnos_mat,cod_maestria',
        ]);

        // Obtener todos los registros de AlumnosMat para la maestría
        // Esto nos dará cada fila de matriculación, que incluye el alumno y el curso
        $matriculas = AlumnosMat::where('cod_maestria', $validated['cod_maestria'])
            ->orderBy('ape_paterno')
            ->orderBy('ape_materno')
            ->orderBy('nom_alumno')
            ->orderBy('num_ciclo_ano_asig') // Opcional: ordenar los cursos por ciclo
            ->get();

        // Estructurar los datos para el reporte
        $alumnosConCursos = [];
        foreach ($matriculas as $matricula) {
            $codAlumno = $matricula->cod_alumno;

            // Si el alumno no ha sido agregado, inicializamos su entrada
            if (!isset($alumnosConCursos[$codAlumno])) {
                $alumnosConCursos[$codAlumno] = [
                    'cod_alumno' => $matricula->cod_alumno,
                    'nombre_completo' => $matricula->ape_paterno . ' ' . $matricula->ape_materno . ', ' . $matricula->nom_alumno,
                    'anio_ingreso' => $matricula->anio_ingreso,
                    'cod_maestria' => $matricula->cod_maestria,
                    'cursos' => [], // Aquí almacenaremos los cursos de este alumno
                ];
            }

            // Agregar el curso a la lista de cursos del alumno
            $alumnosConCursos[$codAlumno]['cursos'][] = [
                'cod_asignatura' => $matricula->cod_asignatura,
                'des_asignatura' => $matricula->des_asignatura,
                'num_ciclo_ano_asig' => $matricula->num_ciclo_ano_asig,
                'num_creditaje' => $matricula->num_creditaje,
                'cod_seccion' => $matricula->cod_seccion,
            ];
        }

        // Convertir el array asociativo a un array indexado si lo prefieres para la vista
        $alumnos = array_values($alumnosConCursos);

        $pdf = PDF::loadView('reportes.alumnosPorProgramaCicloCursos', [
            'alumnos' => $alumnos,
            'filtros' => $validated,
        ]);

        return $pdf->download("reporte-alumnos-por-programa-y-cursos.pdf");
        //return response()->json($alumnos);
    }

    public function totalAlumnosMatPorEspecialidadPdf(Request $request)
    {
        $query = AlumnosMat::query();

        if ($request->filled('cod_semestre')) {
            $query->where('cod_semestre', $request->cod_semestre);
        }

        $totales = $query->select(
            'cod_maestria',
            'des_asignatura',
            'num_ciclo_ano_asig',
            'cod_seccion',
            DB::raw('COUNT(DISTINCT cod_alumno) as total')
        )
            ->groupBy('cod_maestria', 'des_asignatura', 'num_ciclo_ano_asig', 'cod_seccion')
            //->orderBy('num_ciclo_ano_asig', 'asc')
            // Primero muestra el 0, luego los demás en orden ascendente
            ->get();

        $pdf = PDF::loadView('reportes.totalAlumnosMatPorEspecialidad', [
            'totales' => $totales,
            'filtros' => $request->all(),
        ]);

        return $pdf->download("reporte-total-alumnos-por-especialidad.pdf");
        //return response()->json($totales);
    }
    /*
        Funciones para las estadisticas
    */

    public function totalAlumnosMat(Request $request)
    {
        $query = AlumnosMat::query();

        if ($request->has('cod_semestre')) {
            $query->where('cod_semestre', $request->cod_semestre);
        }

        $total = $query->distinct('cod_alumno')->count('cod_alumno');

        return response()->json(['total' => $total]);
    }

    public function totalAlumnosMatPorMaestria(Request $request)
    {
        $query = AlumnosMat::query();

        if ($request->has('cod_semestre')) {
            $query->where('cod_semestre', $request->cod_semestre);
        }

        $totalPorMaestria = $query->select('cod_maestria', DB::raw('COUNT(DISTINCT cod_alumno) as total'))
            ->groupBy('cod_maestria')
            ->get();

        return response()->json($totalPorMaestria);
    }

    public function totalAlumnosMatPorCiclo(Request $request)
    {
        $query = AlumnosMat::query();

        if ($request->has('cod_semestre')) {
            $query->where('cod_semestre', $request->cod_semestre);
        }

        $totalPorCiclo = $query->select('num_ciclo_ano_asig', DB::raw('COUNT(DISTINCT cod_alumno) as total'))
            ->groupBy('num_ciclo_ano_asig')
            ->get();

        return response()->json($totalPorCiclo);
    }

    public function totalAlumnosMatPorAnioIngreso(Request $request)
    {
        $query = AlumnosMat::query();

        if ($request->has('cod_semestre')) {
            $query->where('cod_semestre', $request->cod_semestre);
        }

        $totalPorAnioIngreso = $query->select('anio_ingreso', DB::raw('COUNT(DISTINCT cod_alumno) as total'))
            ->whereNotNull('anio_ingreso')
            ->groupBy('anio_ingreso')
            ->get();

        return response()->json($totalPorAnioIngreso);
    }

    public function fechaDeMatriculacion(Request $request)
    {
        $query = AlumnosMat::query();

        // Filtro opcional por semestre
        if ($request->has('cod_semestre')) {
            $query->where('cod_semestre', $request->cod_semestre);
        }

        // Obtener registros con fechas no nulas
        $registros = $query->select('cod_alumno', 'mod_fecha')
            ->whereNotNull('mod_fecha')
            ->get()
            ->unique('cod_alumno'); // Cada alumno solo una vez


        // Agrupar por fecha formateada
        $agrupados = $registros->map(function ($item) {
            try {
                // Parsear formato tipo "28/03/2025 15:36:44"
                $fecha = Carbon::createFromFormat('d/m/Y H:i:s', $item->mod_fecha)->format('Y-m-d');
            } catch (\Exception $e) {
                $fecha = null;
            }

            return ['fecha' => $fecha];
        })
            ->filter(fn($item) => $item['fecha'] !== null)
            ->groupBy('fecha')
            ->map(fn($items) => count($items))
            ->sortKeys();

        // Generar array con total y acumulado
        $acumulado = 0;
        $data = $agrupados->map(function ($count, $fecha) use (&$acumulado) {
            $acumulado += $count;
            return [
                'fecha' => $fecha,
                'total' => $count,
                'acumulado' => $acumulado
            ];
        })->values();

        return response()->json($data);
    }

    public function totalDeAlumnosPorMaestriaPorCiclo(Request $request)
    {
        $query = AlumnosMat::query();

        if ($request->has('cod_semestre')) {
            $query->where('cod_semestre', $request->cod_semestre);
        }

        $totalPorMaestriaPorCiclo = $query->select('cod_maestria', 'num_ciclo_ano_asig', DB::raw('COUNT(DISTINCT cod_alumno) as total'))
            ->groupBy('cod_maestria', 'num_ciclo_ano_asig')
            ->get();

        return response()->json($totalPorMaestriaPorCiclo);
    }

    public function distribucionCreditos(Request $request)
    {
        $query = AlumnosMat::query();

        if ($request->has('cod_semestre')) {
            $query->where('cod_semestre', $request->cod_semestre);
        }

        $creditos = $query->select('num_creditaje', 'cod_maestria')
            ->whereNotNull('num_creditaje')
            ->get()
            ->pluck('num_creditaje', 'cod_maestria');

        return response()->json($creditos);
    }

    public function cantidadDeAlumnosPorCodigoDePlan(Request $request)
    {
        $query = AlumnosMat::query();

        if ($request->has('cod_semestre')) {
            $query->where('cod_semestre', $request->cod_semestre);
        }

        $totalPorPlan = $query->select('cod_plan', DB::raw('COUNT(DISTINCT cod_alumno) as total'))
            ->groupBy('cod_plan')
            ->get();

        return response()->json($totalPorPlan);
    }

    /**
     * Abrevia el nombre de un curso tomando las iniciales de cada palabra
     *
     * @param string $curso Nombre completo del curso
     * @return string Nombre abreviado del curso
     */
    private function abreviarCurso($curso)
    {
        // Lista de palabras comunes que no se incluirán en la abreviatura
        $excluidas = ['de', 'y', 'en', 'la', 'el', 'los', 'las', 'del', 'con', 'para', 'por'];

        $palabras = explode(' ', $curso);
        $iniciales = '';

        foreach ($palabras as $palabra) {
            $palabra = trim($palabra);
            // Solo agregar inicial si la palabra no está en la lista de excluidas
            if (!in_array(mb_strtolower($palabra), $excluidas) && !empty($palabra)) {
                $iniciales .= mb_substr($palabra, 0, 1);
            }
        }

        return $iniciales;
    }

    public function alumnosMatJson(Request $request)
    {
        $query = AlumnosMat::query();

        if ($request->filled('cod_semestre')) {
            $query->where('cod_semestre', $request->cod_semestre);
        }

        // Trae filas únicas por combinación relevante
        $rows = $query->select(
            'cod_maestria',
            'num_ciclo_ano_asig',
            'des_asignatura',
            'cod_seccion',
            'cod_alumno'
        )
            ->distinct()
            ->orderBy('cod_maestria')
            ->orderBy('num_ciclo_ano_asig')
            ->orderBy('des_asignatura')
            ->orderBy('cod_seccion')
            ->get();

        $programas = [];

        foreach ($rows as $row) {
            $prog  = (string) $row->cod_maestria;
            $ciclo = (int) $row->num_ciclo_ano_asig;
            $rawCurso = trim((string) $row->des_asignatura);
            $cursoKey = Str::upper(Str::ascii($rawCurso));
            $seccion  = $row->cod_seccion ?? 1;
            $alumno   = (string) $row->cod_alumno;

            // --- Programa ---
            if (!isset($programas[$prog])) {
                $programas[$prog] = [
                    'programa' => $prog,
                    'total' => 0,
                    'ciclos' => [],
                    'ciclos_especiales' => [],
                    '_alumnos' => [],
                ];
            }

            // --- Ciclo (normales o especiales) ---
            $grupo = ($ciclo === 0) ? 'ciclos_especiales' : 'ciclos';

            if (!isset($programas[$prog][$grupo][$ciclo])) {
                $programas[$prog][$grupo][$ciclo] = [
                    'ciclo' => $ciclo,
                    'total' => 0,
                    'cursos' => [],
                    '_alumnos' => [],
                ];
            }

            // --- Curso ---
            if (!isset($programas[$prog][$grupo][$ciclo]['cursos'][$cursoKey])) {
                $programas[$prog][$grupo][$ciclo]['cursos'][$cursoKey] = [
                    'curso' => $this->abreviarCurso($rawCurso),
                    'total' => 0,
                    'secciones' => [],
                    '_alumnos' => [],
                ];
            }

            // --- Sección ---
            if (!isset($programas[$prog][$grupo][$ciclo]['cursos'][$cursoKey]['secciones'][$seccion])) {
                $programas[$prog][$grupo][$ciclo]['cursos'][$cursoKey]['secciones'][$seccion] = [
                    'seccion' => $seccion,
                    'total' => 0,
                    '_alumnos' => [],
                ];
            }

            // === Registrar alumno (sets evitan duplicados) ===
            // Primero verificamos si el alumno ya fue contado en este ciclo
            $alumnoYaContadoEnCiclo = isset($programas[$prog][$grupo][$ciclo]['_alumnos'][$alumno]);

            // Sección
            if (!isset($programas[$prog][$grupo][$ciclo]['cursos'][$cursoKey]['secciones'][$seccion]['_alumnos'][$alumno])) {
                $programas[$prog][$grupo][$ciclo]['cursos'][$cursoKey]['secciones'][$seccion]['_alumnos'][$alumno] = true;
                $programas[$prog][$grupo][$ciclo]['cursos'][$cursoKey]['secciones'][$seccion]['total']++;
            }

            // Curso
            if (!isset($programas[$prog][$grupo][$ciclo]['cursos'][$cursoKey]['_alumnos'][$alumno])) {
                $programas[$prog][$grupo][$ciclo]['cursos'][$cursoKey]['_alumnos'][$alumno] = true;
                $programas[$prog][$grupo][$ciclo]['cursos'][$cursoKey]['total']++;
            }

            // Ciclo - Solo sumar si el alumno no ha sido contado en este ciclo
            if (!$alumnoYaContadoEnCiclo) {
                $programas[$prog][$grupo][$ciclo]['_alumnos'][$alumno] = true;
                $programas[$prog][$grupo][$ciclo]['total']++;

                // Programa - Solo sumar si el alumno no ha sido contado en este programa
                if (!isset($programas[$prog]['_alumnos'][$alumno])) {
                    $programas[$prog]['_alumnos'][$alumno] = true;
                    $programas[$prog]['total']++;
                }
            }
        }

        // --- Ordenar y limpiar ---
        foreach ($programas as &$progData) {
            unset($progData['_alumnos']);

            foreach (['ciclos', 'ciclos_especiales'] as $grupo) {
                ksort($progData[$grupo]);
                foreach ($progData[$grupo] as &$cicloData) {
                    unset($cicloData['_alumnos']);
                    uasort($cicloData['cursos'], fn($a, $b) => strnatcasecmp($a['curso'], $b['curso']));
                    foreach ($cicloData['cursos'] as &$cursoData) {
                        unset($cursoData['_alumnos']);
                        ksort($cursoData['secciones']);
                        $cursoData['secciones'] = array_values(array_map(function ($sec) {
                            unset($sec['_alumnos']);
                            return $sec;
                        }, $cursoData['secciones']));
                    }
                    $cicloData['cursos'] = array_values($cicloData['cursos']);
                }
                $progData[$grupo] = array_values($progData[$grupo]);
            }
        }

        return response()->json(array_values($programas));
    }
}
