<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\AlumnosMat;
use App\Models\Docente;
use App\Models\Horario;
use App\Models\Notas;
use App\Models\RegistroHorario;
use App\Models\Usuario;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class DocenteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $docentes = Docente::orderBy('estado', 'asc')->orderBy('created_at', 'desc')->paginate(6);
            if ($docentes->isEmpty()) {
                return response()->json(['message' => 'No se encontraron docentes'], 404);
            }
            return response()->json($docentes);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los docentes', 'details' => $e->getMessage()], 500);
        }
    }

    public function getDocentesForUser()
    {
        try {
            $docentes = Docente::orderBy('estado', 'asc')->orderBy('created_at', 'desc')->get();
            if ($docentes->isEmpty()) {
                return response()->json(['message' => 'No se encontraron docentes'], 404);
            }
            return response()->json($docentes);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los docentes', 'details' => $e->getMessage()], 500);
        }
    }

    public function cursos($id_usuario)
    {
        try {
            $docente = Docente::with(['horarios.curso', 'horarios.aula', 'horarios.semestre'])->where('id_usuario', $id_usuario)->firstOrFail();
            return response()->json([
                'docente' => $docente->nombre . ' ' . $docente->apellido,
                'cursos' => $docente->horarios->map(function ($horario) {
                    return [
                        'id_horario' => $horario->id_horario,
                        'curso' => [
                            'id_curso' => $horario->curso->id_curso,
                            'nombre' => $horario->curso->nombre ?? 'Curso no encontrado',
                            'seccion' => $horario->curso->seccion ?? 'Sección no encontrada',
                            'ciclo' => $horario->curso->ciclo ?? 'Ciclo no encontrado',
                        ],
                        'aula' => $horario->aula->nombre ?? 'Aula no encontrada',
                        'semestre' => $horario->semestre->nombre ?? 'Semestre no encontrado',
                        'dia' => $horario->dia,
                        'hora_inicio' => $horario->hora_inicio,
                        'hora_fin' => $horario->hora_fin,
                        'modalidad' => $horario->modalidad,
                        'estado' => $horario->estado,
                    ];
                }),
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener los cursos del docente', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'nombre' => 'required|max:100',
                'apellido' => 'required|max:100',
                'email' => 'required|max:255|unique:docentes',
                'biografia' => 'required',
                'grado_academico' => 'required|max:20',
                'dni' => 'required|max:11|unique:docentes|min:8',
                'telefono' => 'required|max:10',
                'cumpleanios' => 'required|date',
                'contrato' => 'required|max:100|in:Contratado,Planta',
                'estado' => 'required|boolean',
            ]);

            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()->all()], 400);
            }

            DB::beginTransaction();

            $usuario = Usuario::create([
                'nombre' => $request->nombre,
                'apellido' => $request->apellido,
                'correo' => $request->email,
                'dni' => $request->dni,
                'estado' => $request->estado ? 'inactivo' : 'activo',
                'rol' => 'docente',
            ]);

            $docente = $usuario->docente()->create($request->only([
                'nombre',
                'apellido',
                'email',
                'dni',
                'telefono',
                'cumpleanios',
                'biografia',
                'grado_academico',
                'contrato',
                'estado'
            ]));

            DB::commit();
            return response()->json($docente, 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Error al crear el docente', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $docente = Docente::find($id);
            if (!$docente) {
                return response()->json('Docente no encontrado', 404);
            }
            return response()->json($docente);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener el docente', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $docente = Docente::find($id);

        if (!$docente) {
            return response()->json('Docente no encontrado', 404);
        }



        $validator = Validator::make($request->all(), [
            'nombre' => 'sometimes|required|max:100',
            'apellido' => 'sometimes|required|max:100',
            'email' => 'sometimes|required|max:255|unique:docentes,email,' . $id . ',id_docente',
            'biografia' => 'sometimes|required',
            'grado_academico' => 'sometimes|required|max:20',
            'dni' => 'sometimes|required|max:11|min:8|unique:docentes,dni,' . $id . ',id_docente',
            'telefono' => 'sometimes|required|max:10',
            'cumpleanios' => 'sometimes|required|date',
            'contrato' => 'sometimes|required|max:100|in:Contratado,Planta',
            'estado' => 'sometimes|required|boolean',
        ]);

        if ($validator->fails()) {
            $messages = $validator->errors()->all();

            return response()->json(['errors' => $messages], 400);
        }

        try {
            DB::beginTransaction();

            $docente->update($validator->validated());

            // Actualizar los campos relacionados en la tabla Usuario si están presentes en la solicitud
            $fieldsToUpdate = [
                'estado' => $request->estado ? 'inactivo' : 'activo',
                'correo' => $request->email,
                'dni' => $request->dni,
                'nombre' => $request->nombre,
                'apellido' => $request->apellido,
                'telefono' => $request->telefono,
            ];


            if ($docente->usuario) {
                $docente->usuario->update(array_filter($fieldsToUpdate, fn($value) => !is_null($value)));
            }

            $docente->usuario->update(array_filter($fieldsToUpdate, fn($value) => !is_null($value)));

            DB::commit();
            return response()->json($docente);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Error al actualizar el docente', 'details' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $docente = Docente::findOrFail($id);

            // Cambiar el estado del docente a true (inactivo)
            $docente->update(['estado' => true]);

            // Cambiar el estado del usuario relacionado a 'inactivo'
            $docente->usuario->update(['estado' => 'inactivo']);

            return response()->json(['message' => 'Estado del docente y usuario cambiado correctamente']);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al cambiar el estado del docente y usuario', 'details' => $e->getMessage()], 500);
        }
    }

    public function showDocentesActivos()
    {
        try {
            // Obtener docentes activos, asumiendo que false representa activos
            $docentes = Docente::where('estado', false)->get();

            // Si no se encontraron docentes, retorna un arreglo vacío con código 200
            if ($docentes->isEmpty()) {
                return response()->json(['message' => 'No se encontraron docentes activos', 'data' => []], 200);
            }

            return response()->json(['data' => $docentes], 200);
        } catch (\Exception $e) {
            // Captura de errores y retorno de mensaje de error
            return response()->json([
                'error' => 'Error al obtener los docentes activos',
                'details' => $e->getMessage()
            ], 500);
        }
    }

    /**
     ** Estadísticas de docentes
     */

    public function getDocentesPorGrado()
    {
        try {
            $data = Docente::select('grado_academico', DB::raw('count(*) as total'))
                ->groupBy('grado_academico')
                ->get();

            $result = $data->map(function ($item) {
                return [
                    'grado_academico' => $item->grado_academico,
                    'total' => $item->total
                ];
            });

            return response()->json($result, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las estadísticas de docentes por grado académico', 'details' => $e->getMessage()], 500);
        }
    }

    public function getDocentesPorContrato()
    {
        try {
            $data = Docente::select('contrato', DB::raw('count(*) as total'))
                ->groupBy('contrato')
                ->get();

            $result = $data->map(function ($item) {
                return [
                    'contrato' => $item->contrato,
                    'total' => $item->total
                ];
            });

            return response()->json($result, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener las estadísticas de docentes por contrato', 'details' => $e->getMessage()], 500);
        }
    }

    //funcion para obtener 
    public function getRegistroHorarios($idDocente)
    {
        // Buscar el docente por su ID
        $docente = Docente::find($idDocente);

        if (!$docente) {
            return response()->json(['message' => 'Docente no encontrado'], 404);
        }

        // Obtener los registros de los horarios relacionados con este docente
        $registros = RegistroHorario::whereHas('horario', function ($query) use ($idDocente) {
            // Filtrar los horarios por el id_docente
            $query->where('id_docente', $idDocente);
        })
            ->with('horario') // Cargar la relación de horario
            ->get()
            ->map(function ($registro) {
                return [
                    'curso' => $registro->horario->curso->nombre, // Asegúrate de tener la relación 'curso' en el modelo Horario
                    'fecha_registro' => $registro->fecha_registro, // Fecha en formato 'Y-m-d'
                    'hora_entrada' => $registro->hora_entrada ? $registro->hora_entrada : null,
                    'hora_salida' => $registro->hora_salida ? $registro->hora_salida : null,
                    'estado' => $registro->estado,
                    'semana' => $registro->semana,
                ];
            });

        // Estructura de la respuesta
        return response()->json([
            'docente' => $docente->nombre . ' ' . $docente->apellido, // Concatenar nombre y apellido del docente
            'registros' => $registros,
        ]);
    }

    public function alumnosPorHorario($id_horario)
    {
        try {
            $horario = Horario::with('curso')->findOrFail($id_horario);
            $curso = $horario->curso;

            if (!$curso) {
                return response()->json(['error' => 'Curso no encontrado'], 404);
            }

            $seccion = match ($curso->seccion) {
                'A' => 1,
                'B' => 2,
                'C' => 3,
                'D' => 4,
                default => 0,
            };

            $alumnos = AlumnosMat::where('des_asignatura', $curso->nombre)
                ->where('cod_seccion', $seccion)
                ->where('num_ciclo_ano_asig', $curso->ciclo)
                ->get();

            // Obtener todas las notas de ese horario
            $notas = Notas::where('id_horario', $id_horario)->get()->keyBy('cod_alumno');

            // Unir los datos
            $alumnosConNotas = $alumnos->map(function ($alumno) use ($notas) {
                $nota = $notas[$alumno->cod_alumno] ?? null;

                return [
                    ...$alumno->toArray(),
                    'id' => $nota->id ?? null,
                    'nota1' => $nota->nota1 ?? null,
                    'nota2' => $nota->nota2 ?? null,
                    'nota3' => $nota->nota3 ?? null,
                    'promedio' => $nota->promedio ?? null,
                    'promedio_letras' => $nota->promedio_letras ?? null,
                ];
            });

            return response()->json([
                'curso' => $curso->nombre,
                'seccion' => $seccion,
                'ciclo' => $curso->ciclo,
                'alumnos' => $alumnosConNotas,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Error al obtener los alumnos del curso',
                'details' => $e->getMessage(),
            ], 500);
        }
    }

    public function getAlumnosAndNotasByHorario($id_horario)
    {
        try {
            // 1. Cargar el horario y el curso relacionado
            $horario = Horario::with('curso')->findOrFail($id_horario);
            $curso = $horario->curso;
            $programa = $horario->curso->programa->codigo;

            if (!$curso) {
                return response()->json(['error' => 'Curso no encontrado para este horario'], 404);
            }

            $nombreCursoNormalizado = $this->normalizarTexto($curso->nombre);

            $esSelectivo = AlumnosMat::where('cod_grupo', 'GE')
                ->where('cod_maestria', $programa)
                ->whereRaw("UPPER(des_asignatura) LIKE UPPER(?)", ["%$nombreCursoNormalizado%"])
                ->exists();

            $queryAlumnos = AlumnosMat::query()
                ->where('cod_maestria', $programa)
                ->whereNotNull('des_asignatura'); // prevención

            $letraSeccion = trim(strtoupper($curso->seccion));

            $seccion = match ($letraSeccion) {
                'A' => 1,
                'B' => 2,
                'C' => 3,
                'D' => 4,
                default => 0,
            };

            if ($esSelectivo) {

                $queryAlumnos
                    ->where('cod_grupo', 'GE')
                    ->where('cod_seccion', $seccion);
            } else {

                $queryAlumnos
                    ->where('cod_seccion', $seccion)
                    ->where('num_ciclo_ano_asig', $curso->ciclo);
            };

            $alumnos = $queryAlumnos->get();

            $alumnosFiltrados = $alumnos->filter(function ($alumno) use ($nombreCursoNormalizado) {
                $asignaturaNormalizada = $this->normalizarTexto($alumno->des_asignatura);
                similar_text($nombreCursoNormalizado, $asignaturaNormalizada, $percent);
                return $percent >= 80;
            });

            $cantidadAlumnos = $alumnosFiltrados->count();

            $notasExistentes = Notas::where('id_horario', $id_horario)
                ->get()
                ->keyBy('cod_alumno');

            $alumnosConNotas = $alumnosFiltrados
                ->map(function ($alumno) use ($notasExistentes) {
                    $nota = $notasExistentes->get($alumno->cod_alumno);

                    return [
                        'cod_alumno'        => $alumno->cod_alumno,
                        'ape_paterno'       => $alumno->ape_paterno,
                        'ape_materno'       => $alumno->ape_materno,
                        'nom_alumno'        => $alumno->nom_alumno,
                        'nombre_completo'   => "{$alumno->ape_paterno} {$alumno->ape_materno}, {$alumno->nom_alumno}",

                        'id'                => $nota?->id,
                        'nota1'             => $nota?->nota1 !== null ? (int) $nota->nota1 : null,
                        'nota2'             => $nota?->nota2 !== null ? (int) $nota->nota2 : null,
                        'nota3'             => $nota?->nota3 !== null ? (int) $nota->nota3 : null,
                        'promedio'          => $nota?->promedio !== null ? (float) $nota->promedio : null,
                        'promedio_letras'   => $nota?->promedio_letras !== null ? strtoupper($nota->promedio_letras) : null,
                    ];
                })
                ->values(); // ← esto normaliza el array


            return response()->json([
                'curso'     => $curso->nombre,
                'ciclo'     => $curso->ciclo,
                'seccion'   => $curso->seccion,
                'alumnos'   => $alumnosConNotas,
                'cantidadAlumnos' => $cantidadAlumnos,
                'programa' => $horario->curso->programa->codigo,
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json(['error' => 'Horario no encontrado.', 'details' => $e->getMessage()], 404);
        } catch (\Exception $e) {
            return response()->json([
                'error'     => 'Error al obtener los alumnos y sus notas.',
                'details'   => $e->getMessage(),
                //'trace'     => $e->getTraceAsString() // Solo en desarrollo para depuración
            ], 500);
        }
    }

    private function normalizarTexto($texto)
    {
        // Convert to uppercase and normalize accents using iconv
        $texto = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', mb_strtoupper($texto, 'UTF-8'));

        // Remove special characters and extra spaces
        $texto = preg_replace('/[^A-Z0-9 ]/u', '', $texto);
        $texto = preg_replace('/\s+/', ' ', $texto);

        return trim($texto);
    }
}
