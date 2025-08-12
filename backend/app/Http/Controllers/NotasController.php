<?php

namespace App\Http\Controllers;

use App\Exports\NotasExport;
use App\Models\AlumnosMat;
use App\Models\Horario;
use App\Models\Notas;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;

class NotasController extends Controller
{
    // 1. Listar notas de un curso
    public function index($id_horario)
    {
        $notas = Notas::where('id_horario', $id_horario)->get();
        return response()->json($notas);
    }

    // 2. Registrar nota de un alumno
    public function store(Request $request)
    {
        $request->validate([
            'cod_alumno' => 'required|string',
            'id_horario' => 'required|integer|exists:horarios,id_horario',
            'nota1' => 'nullable|numeric',
            'nota2' => 'nullable|numeric',
            'nota3' => 'nullable|numeric',
        ]);

        $promedio = $this->calcularPromedio($request->nota1, $request->nota2, $request->nota3);

        $nota = Notas::create([
            'cod_alumno' => $request->cod_alumno,
            'id_horario' => $request->id_horario,
            'nota1' => $request->nota1,
            'nota2' => $request->nota2,
            'nota3' => $request->nota3,
            'promedio' => $promedio,
            'promedio_letras' => $this->numeroALetras(round($promedio)),
        ]);

        return response()->json($nota, 201);
    }

    // 3. Actualizar nota
    public function update(Request $request, $id)
    {
        $nota = Notas::findOrFail($id);

        $request->validate([
            'nota1' => 'nullable|numeric',
            'nota2' => 'nullable|numeric',
            'nota3' => 'nullable|numeric',
        ]);

        $nota->update([
            'nota1' => $request->nota1,
            'nota2' => $request->nota2,
            'nota3' => $request->nota3,
            'promedio' => $this->calcularPromedio($request->nota1, $request->nota2, $request->nota3),
            'promedio_letras' => $this->numeroALetras(round($this->calcularPromedio($request->nota1, $request->nota2, $request->nota3))),
        ]);

        return response()->json($nota);
    }

    // 4. Guardar notas por lote
    public function guardarLote(Request $request)
    {
        $notas = $request->all(); // Array de notas
        $exitosas = 0;
        $fallidas = 0;

        $notasGuardadas = [];

        foreach ($notas as $notaData) {
            try {
                $promedio = $this->calcularPromedio($notaData['nota1'], $notaData['nota2'], $notaData['nota3']);
                $promedio_letras = $this->numeroALetras(round($promedio));

                if (isset($notaData['id'])) {
                    $nota = Notas::findOrFail($notaData['id']);
                    $nota->update([
                        'nota1' => $notaData['nota1'],
                        'nota2' => $notaData['nota2'],
                        'nota3' => $notaData['nota3'],
                        'promedio' => $promedio,
                        'promedio_letras' => $promedio_letras,
                    ]);
                } else {
                    $nota = Notas::create([
                        'cod_alumno' => $notaData['cod_alumno'],
                        'id_horario' => $notaData['id_horario'],
                        'nota1' => $notaData['nota1'],
                        'nota2' => $notaData['nota2'],
                        'nota3' => $notaData['nota3'],
                        'promedio' => $promedio,
                        'promedio_letras' => $promedio_letras,
                    ]);
                }

                $notasGuardadas[] = $nota;
                $exitosas++;
            } catch (\Throwable $e) {
                $fallidas++;
            }
        }

        return response()->json([
            'notas' => $notasGuardadas,
            'exitosas' => $exitosas,
            'fallidas' => $fallidas,
        ], 201);
    }

    // 4. Ver detalle (opcional)
    public function show($id)
    {
        $nota = Notas::findOrFail($id);
        return response()->json($nota);
    }

    // 5. Eliminar nota (opcional)
    public function destroy($id)
    {
        $nota = Notas::findOrFail($id);
        $nota->delete();
        return response()->json(['message' => 'Nota eliminada correctamente']);
    }

    // ======== Funciones auxiliares ======== //
    private function calcularPromedio($n1, $n2, $n3)
    {
        $notas = array_filter([$n1, $n2, $n3], fn($n) => $n !== null);
        return count($notas) ? array_sum($notas) / count($notas) : null;
    }

    private function numeroALetras($numero)
    {
        $map = [
            0 => 'cero',
            1 => 'uno',
            2 => 'dos',
            3 => 'tres',
            4 => 'cuatro',
            5 => 'cinco',
            6 => 'seis',
            7 => 'siete',
            8 => 'ocho',
            9 => 'nueve',
            10 => 'diez',
            11 => 'once',
            12 => 'doce',
            13 => 'trece',
            14 => 'catorce',
            15 => 'quince',
            16 => 'dieciséis',
            17 => 'diecisiete',
            18 => 'dieciocho',
            19 => 'diecinueve',
            20 => 'veinte',
        ];
        return $map[$numero] ?? (string) $numero;
    }

    public function obtenerAlumnosConNotasPorHorario(int $id_horario)
    {
        $horario = Horario::with('curso', 'docente')->findOrFail($id_horario);
        $curso = $horario->curso;

        if (!$curso) {
            throw new \Exception('Curso no encontrado para este horario');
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

        $notasExistentes = Notas::where('id_horario', $id_horario)
            ->get()
            ->keyBy('cod_alumno');

        $alumnosConNotas = $alumnos->map(function ($alumno) use ($notasExistentes) {
            $nota = $notasExistentes->get($alumno->cod_alumno);

            return [
                'cod_alumno'        => $alumno->cod_alumno,
                'ape_paterno'       => $alumno->ape_paterno,
                'ape_materno'       => $alumno->ape_materno,
                'nom_alumno'        => $alumno->nom_alumno,
                'nombre_completo'   => "{$alumno->ape_paterno} {$alumno->ape_materno}, {$alumno->nom_alumno}",
                'id'                => $nota ? $nota->id : null,
                'nota1'             => $nota ? (int) $nota->nota1 : null,
                'nota2'             => $nota ? (int) $nota->nota2 : null,
                'nota3'             => $nota ? (int) $nota->nota3 : null,
                'promedio'          => $nota ? (float) $nota->promedio : null,
                'promedio_letras'   => $nota ? strtoupper($nota->promedio_letras) : null,
            ];
        });

        return [
            'curso'    => $curso->nombre,
            'programa' => $curso->programa->nombre,
            'ciclo'    => $curso->ciclo,
            'seccion'  => $curso->seccion,
            'alumnos'  => $alumnosConNotas,
            'docente'  => $horario->docente->nombre . ' ' . $horario->docente->apellido,
            'dia'      => $horario->dia,
            'inicio'   => $horario->hora_inicio,
            'fin'      => $horario->hora_fin,
        ];
    }



    public function exportarNotasHorarioExcel($id_horario)
    {
        try {
            $data = $this->obtenerAlumnosConNotasPorHorario($id_horario);

            return Excel::download(new NotasExport($data), "notas_horario_{$id_horario}.xlsx");
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Error al exportar las notas',
                'details' => $e->getMessage()
            ], 500);
        }
    }
}
