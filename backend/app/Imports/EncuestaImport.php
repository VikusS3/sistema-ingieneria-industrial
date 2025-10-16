<?php

namespace App\Imports;

use App\Models\Encuesta;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;
use PhpOffice\PhpSpreadsheet\Shared\Date;
use Carbon\Carbon;

class EncuestaImport implements ToCollection
{
    protected $formularioId;

    public function __construct($formularioId)
    {
        $this->formularioId = $formularioId;
    }

    public function collection(Collection $rows)
    {
        if ($rows->isEmpty()) return;

        // Leer encabezado
        $encabezado = $rows->shift();

        // Buscar índices de columnas clave según texto real del Excel
        $indices = [
            'programa' => $this->buscarIndice($encabezado, 'programa de la unidad de posgrado'),
            'motivacion' => $this->buscarIndice($encabezado, 'motiva el interés'),
            'claridad' => $this->buscarIndice($encabezado, 'transmite con claridad'),
            'metodos' => $this->buscarIndice($encabezado, 'métodos de enseñanza'),
            'actitud' => $this->buscarIndice($encabezado, 'trato respetuoso'),
            'objetivos' => $this->buscarIndice($encabezado, 'cumplido con los objetivos'),
            'material' => $this->buscarIndice($encabezado, 'material didáctico'),
            'expectativas' => $this->buscarIndice($encabezado, 'expectativas de aprendizaje'),
            'novedad' => $this->buscarIndice($encabezado, 'información nueva'),
            'soporte' => $this->buscarIndice($encabezado, 'soporte adecuado'),
            'comunicacion' => $this->buscarIndice($encabezado, 'comunicación fluida'),
            'tramites' => $this->buscarIndice($encabezado, 'trámites administrativos'),
            'respuesta' => $this->buscarIndice($encabezado, 'personal administrativo responde'),
            'sugerencia' => $this->buscarIndice($encabezado, 'mejorar'),
        ];

        foreach ($rows as $fila) {
            // Marca temporal
            $valorFecha = $fila[0] ?? null;
            $marcaTemporal = $this->parseFecha($valorFecha);

            // Ciclo y curso/docente
            $ciclo = $this->buscarPrimeroNoVacio($fila, 2, 10);
            $cursoDocente = $this->buscarPrimeroNoVacio($fila, 10, 80);

            Encuesta::create([
                'formulario_id' => $this->formularioId,
                'marca_temporal' => $marcaTemporal,
                'programa' => $fila[$indices['programa']] ?? null,
                'ciclo' => $ciclo,
                'curso_docente' => $cursoDocente,
                'motivacion' => $fila[$indices['motivacion']] ?? null,
                'claridad' => $fila[$indices['claridad']] ?? null,
                'metodos' => $fila[$indices['metodos']] ?? null,
                'actitud' => $fila[$indices['actitud']] ?? null,
                'objetivos' => $fila[$indices['objetivos']] ?? null,
                'material' => $fila[$indices['material']] ?? null,
                'expectativas' => $fila[$indices['expectativas']] ?? null,
                'novedad' => $fila[$indices['novedad']] ?? null,
                'soporte' => $fila[$indices['soporte']] ?? null,
                'comunicacion' => $fila[$indices['comunicacion']] ?? null,
                'tramites' => $fila[$indices['tramites']] ?? null,
                'respuesta' => $fila[$indices['respuesta']] ?? null,
                'sugerencia' => $fila[$indices['sugerencia']] ?? null,
            ]);
        }
    }

    private function buscarIndice($encabezado, $palabra)
    {
        foreach ($encabezado as $index => $columna) {
            if (stripos($columna, $palabra) !== false) {
                return $index;
            }
        }
        return null;
    }

    private function buscarPrimeroNoVacio($fila, $inicio, $fin)
    {
        for ($i = $inicio; $i <= $fin; $i++) {
            if (!empty($fila[$i])) {
                return trim($fila[$i]);
            }
        }
        return null;
    }

    private function parseFecha($valor)
    {
        if (is_numeric($valor)) {
            return Date::excelToDateTimeObject($valor)->format('Y-m-d H:i:s');
        }
        try {
            return Carbon::parse($valor)->format('Y-m-d H:i:s');
        } catch (\Exception $e) {
            return null;
        }
    }
}
