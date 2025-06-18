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
        }

        th,
        td {
            border: 1px solid #999;
            padding: 6px;
            text-align: left;
        }

        th {
            background-color: #f0f0f0;
        }

        h1,
        h2,
        h3 {
            margin-bottom: 5px;
        }

        .section-title {
            background-color: #e0e0e0;
            font-weight: bold;
            padding: 6px;
            margin-top: 20px;
        }

        .no-data {
            font-style: italic;
            color: #666;
        }
    </style>
</head>

<body>
    <h1>{{ $title }}</h1>
    <p><strong>Fecha:</strong> {{ $date }}</p>

    @foreach ($estadisticas as $docente => $estadistica)
        @php
            $last_dash_pos = strrpos($docente, ' - ');
            $curso = substr($docente, 0, $last_dash_pos);
            $nombre_docente = substr($docente, $last_dash_pos + 3);

            $maestrias = is_array($estadistica['maestrias'])
                ? implode(', ', $estadistica['maestrias'])
                : $estadistica['maestrias'] ?? 'N/A';
            $sugerencias = is_array($estadistica['sugerencias'])
                ? implode(' | ', $estadistica['sugerencias'])
                : $estadistica['sugerencias'] ?? 'No hay observaciones';
        @endphp

        <hr>
        <h2>Curso: {{ $curso }}</h2>
        <h3>Docente: {{ $nombre_docente }}</h3>
        <p><strong>Programa/Maestría:</strong> {{ $maestrias }}</p>
        <p><strong>Total de respuestas:</strong> {{ $estadistica['total_respuestas'] }}</p>

        {{-- Evaluación del docente --}}
        <div class="section-title">Evaluación del Docente</div>
        <table>
            <thead>
                <tr>
                    <th>Pregunta</th>
                    <th>Total Respuestas</th>
                    <th>Máximo</th>
                    <th>Obtenido</th>
                    <th>%</th>
                    <th>Vigesimal</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($estadistica['estadisticas_evaluacion'] as $item)
                    <tr>
                        <td>{{ $item['pregunta'] }}</td>
                        <td>{{ $item['total_respuestas'] }}</td>
                        <td>{{ $item['maximo'] }}</td>
                        <td>{{ $item['obtenido'] }}</td>
                        <td>{{ $item['porcentaje'] }}</td>
                        <td>{{ $item['calificacion_vigesimal'] }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>
        <p><strong>Resultado final evaluación docente:</strong>
            {{ $estadistica['resultado_final_evaluacion']['porcentaje_general'] }} - Calificación:
            {{ $estadistica['resultado_final_evaluacion']['calificacion_vigesimal_general'] }}</p>

        {{-- Evaluación del curso --}}
        <div class="section-title">Evaluación del Curso</div>
        <table>
            <thead>
                <tr>
                    <th>Pregunta</th>
                    <th>Total Respuestas</th>
                    <th>Máximo</th>
                    <th>Obtenido</th>
                    <th>%</th>
                    <th>Vigesimal</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($estadistica['estadisticas_curso'] as $item)
                    <tr>
                        <td>{{ $item['pregunta'] }}</td>
                        <td>{{ $item['total_respuestas'] }}</td>
                        <td>{{ $item['maximo'] }}</td>
                        <td>{{ $item['obtenido'] }}</td>
                        <td>{{ $item['porcentaje'] }}</td>
                        <td>{{ $item['calificacion_vigesimal'] }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>
        <p><strong>Resultado final evaluación del curso:</strong>
            {{ $estadistica['resultado_final_curso']['porcentaje_general'] }} - Calificación:
            {{ $estadistica['resultado_final_curso']['calificacion_vigesimal_general'] }}</p>

        {{-- Resultados globales --}}
        <div class="section-title">Resultado Global</div>
        <p><strong>Porcentaje general:</strong> {{ $estadistica['resultado_final']['porcentaje_general'] }}</p>
        <p><strong>Calificación vigesimal general:</strong>
            {{ $estadistica['resultado_final']['calificacion_vigesimal_general'] }}</p>

        {{-- Observaciones / sugerencias --}}
        <div class="section-title">Sugerencias</div>
        <p>{{ $sugerencias ?: 'No hay observaciones' }}</p>
        <div style="page-break-after: always;"></div>
    @endforeach
</body>

</html>
