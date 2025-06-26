<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: "Lucida Sans Unicode", "Lucida Grande", sans-serif;
            font-size: 12px;
            color: #333;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
            font-size: 11px;
        }

        th,
        td {
            border: 1px solid #ccc;
            padding: 4px 6px;
            text-align: center;
        }

        th {
            background-color: #f2f2f2;
            font-weight: bold;
        }

        .section-header {
            background-color: #dcdcdc;
            font-weight: bold;
            text-align: left;
            padding: 6px;
            border: 1px solid #999;
            font-size: 12px;
        }

        .no-data {
            font-style: italic;
            color: #666;
            text-align: center;
        }

        h2,
        h3 {
            margin: 4px 0;
            text-align: center;
        }

        .logo {
            width: 60px;
            height: auto;
            float: left;
        }
    </style>
</head>

<body>
    @foreach ($estadisticas as $docente => $estadistica)
        @php
            $last_dash_pos = strrpos($docente, ' - ');
            $curso = substr($docente, 0, $last_dash_pos);
            $nombre_docente = substr($docente, $last_dash_pos + 3);

            $maestrias = is_array($estadistica['maestrias'])
                ? implode(', ', $estadistica['maestrias'])
                : $estadistica['maestrias'] ?? 'N/A';
            $sugerencias = is_array($estadistica['sugerencias'])
                ? $estadistica['sugerencias']
                : json_decode($estadistica['sugerencias'], true);
        @endphp

        <table>
            <tr>
                <td colspan="6">
                    <img src="{{ public_path('images/logoReporteUPG.jpg') }}" alt="Logo Universidad" class="logo">
                    <h2><span style="color: red;">INFORME RESULTADOS</span> DE ENCUESTA</h2>
                </td>
            </tr>
            <tr>
                <td colspan="6">
                    <h3>RESULTADOS - ENCUESTA DE SATISFACCION - SEMESTRE ACADÉMICO {{ $semestre ?? '202X-X' }}</h3>
                </td>
            </tr>

            <tr>
                <th>PROGRAMA</th>
                <td colspan="5">{{ json_decode($maestrias)[0] ?? $maestrias }}</td>
            </tr>
            <tr>
                <th>CURSO</th>
                <td colspan="5">{{ $curso }}</td>
            </tr>
            <tr>
                <th>DOCENTE</th>
                <td colspan="5">{{ $nombre_docente }}</td>
            </tr>
            <tr>
                <th>CICLO</th>
                <td colspan="5">{{ $estadistica['ciclo'] }}</td>
            </tr>
            <tr>
                <th>TOTAL RESPUESTAS</th>
                <td colspan="5">{{ $estadistica['total_respuestas'] }}</td>
            </tr>

            {{-- Evaluación Docente --}}
            <tr>
                <td colspan="6" class="section-header">Evaluación del Docente</td>
            </tr>
            <tr>
                <th colspan="2">Pregunta</th>
                <th>Máximo</th>
                <th>Obtenido</th>
                <th>Porcentaje</th>
                <th>Vigesimal</th>

            </tr>
            @foreach ($estadistica['estadisticas_evaluacion'] as $item)
                <tr>
                    <td colspan="2" style="text-align: left;">{{ $item['pregunta'] }}</td>
                    <td>{{ $item['maximo'] }}</td>
                    <td>{{ $item['obtenido'] }}</td>
                    <td>{{ $item['porcentaje'] }}</td>
                    <td>{{ $item['calificacion_vigesimal'] }}</td>
                </tr>
            @endforeach
            <tr style="font-weight: bold; background-color: #f9f9f9;">
                <td colspan="4">Resultado final evaluación docente</td>
                <td>{{ $estadistica['resultado_final_evaluacion']['porcentaje_general'] }}</td>
                <td>{{ $estadistica['resultado_final_evaluacion']['calificacion_vigesimal_general'] }}</td>
            </tr>

            {{-- Evaluación Curso --}}
            <tr>
                <td colspan="6" class="section-header">Evaluación del Curso</td>
            </tr>
            <tr>
                <th colspan="2">Pregunta</th>
                <th>Máximo</th>
                <th>Obtenido</th>
                <th>Porcentaje</th>
                <th>Vigesimal</th>
            </tr>
            @foreach ($estadistica['estadisticas_curso'] as $item)
                <tr>
                    <td colspan="2" style="text-align: left;">{{ $item['pregunta'] }}</td>
                    <td>{{ $item['maximo'] }}</td>
                    <td>{{ $item['obtenido'] }}</td>
                    <td>{{ $item['porcentaje'] }}</td>
                    <td>{{ $item['calificacion_vigesimal'] }}</td>
                </tr>
            @endforeach
            <tr style="font-weight: bold; background-color: #f9f9f9;">
                <td colspan="4">Resultado final evaluación curso</td>
                <td>{{ $estadistica['resultado_final_curso']['porcentaje_general'] }}</td>
                <td>{{ $estadistica['resultado_final_curso']['calificacion_vigesimal_general'] }}</td>
            </tr>

            {{-- Resultados Globales --}}
            <tr style="font-weight: bold; background-color: #ffc107;">
                <td colspan="4">RESULTADO GLOBAL</td>
                <td>{{ $estadistica['resultado_final']['porcentaje_general'] }}</td>
                <td>{{ $estadistica['resultado_final']['calificacion_vigesimal_general'] }}</td>
            </tr>

            {{-- Sugerencias --}}
            <tr>
                <td colspan="6" class="section-header">Sugerencias</td>
            </tr>
            @if (!empty($sugerencias))
                @foreach ($sugerencias as $comentario)
                    <tr>
                        <td colspan="6" style="text-align: left;">• {{ strtoupper($comentario) }}</td>
                    </tr>
                @endforeach
            @else
                <tr>
                    <td colspan="6" class="no-data">No hay observaciones</td>
                </tr>
            @endif
        </table>

        <div style="page-break-after: always;"></div>
    @endforeach
</body>

</html>
