<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
        }
        h1 {
            text-align: center;
            color: #333;
        }
        .header {
            text-align: center;
            margin-bottom: 20px;
        }
        .header p {
            margin: 5px 0;
        }
        .section {
            margin-bottom: 30px;
            page-break-after: always; /* Forzar salto de página después de cada docente */
        }
        .section:last-child {
            page-break-after: auto; /* Evitar salto de página después del último docente */
        }
        .section h2 {
            background-color: #f4f4f4;
            padding: 10px;
            border-left: 5px solid #333;
        }
        .table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }
        .table th, .table td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: center;
        }
        .table th {
            background-color: #f4f4f4;
        }
        .table tr:nth-child(even) {
            background-color: #f9f9f9;
        }
        .table tr:hover {
            background-color: #f1f1f1;
        }
        .resultado-final {
            margin-top: 20px;
            padding: 15px;
            background-color: #f4f4f4;
            border-left: 5px solid #333;
        }
        .resultado-final p {
            margin: 5px 0;
        }
    </style>
</head>
<body>
   

    @foreach($estadisticas as $docente => $estadistica)
    <div class="header">
        <h1>{{ $title }}</h1>
        <p>Fecha: {{ $date }}</p>
        <p>
            Total de respuestas: {{ $estadistica['total_respuestas'] }} |
        </p>
    </div>
        <div class="section">
            <h2>Docente: {{ $docente }}</h2>
            @php
                $last_dash_pos = strrpos($docente, ' - ');
                $curso = substr($docente, 0, $last_dash_pos);
                $nombre_docente = substr($docente, $last_dash_pos + 3);    
            @endphp
            <p>Curso: {{ $curso }}</p>
            <p>Docente: {{ $nombre_docente }}</p>

            <h3>Evaluación Docente</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Pregunta</th>
                        <th>Total Respuestas</th>
                        <th>Máximo</th>
                        <th>Obtenido</th>
                        <th>Porcentaje</th>
                        <th>Calificación Vigesimal</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($estadistica['estadisticas_evaluacion'] as $pregunta)
                        <tr>
                            <td>{{ $pregunta['pregunta'] }}</td>
                            <td>{{ $pregunta['total_respuestas'] }}</td>
                            <td>{{ $pregunta['maximo'] }}</td>
                            <td>{{ $pregunta['obtenido'] }}</td>
                            <td>{{ $pregunta['porcentaje'] }}</td>
                            <td>{{ $pregunta['calificacion_vigesimal'] }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>

            <h3>Evaluación del Curso</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Pregunta</th>
                        <th>Total Respuestas</th>
                        <th>Máximo</th>
                        <th>Obtenido</th>
                        <th>Porcentaje</th>
                        <th>Calificación Vigesimal</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($estadistica['estadisticas_curso'] as $pregunta)
                        <tr>
                            <td>{{ $pregunta['pregunta'] }}</td>
                            <td>{{ $pregunta['total_respuestas'] }}</td>
                            <td>{{ $pregunta['maximo'] }}</td>
                            <td>{{ $pregunta['obtenido'] }}</td>
                            <td>{{ $pregunta['porcentaje'] }}</td>
                            <td>{{ $pregunta['calificacion_vigesimal'] }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>

            <h3>Resultados Finales</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Tipo</th>
                        <th>Total Máximos</th>
                        <th>Total Obtenidos</th>
                        <th>Porcentaje General</th>
                        <th>Calificación Vigesimal General</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Evaluación Docente</td>
                        <td>{{ $estadistica['resultado_final_evaluacion']['total_maximos'] }}</td>
                        <td>{{ $estadistica['resultado_final_evaluacion']['total_obtenidos'] }}</td>
                        <td>{{ $estadistica['resultado_final_evaluacion']['porcentaje_general'] }}</td>
                        <td>{{ $estadistica['resultado_final_evaluacion']['calificacion_vigesimal_general'] }}</td>
                    </tr>
                    <tr>
                        <td>Curso</td>
                        <td>{{ $estadistica['resultado_final_curso']['total_maximos'] }}</td>
                        <td>{{ $estadistica['resultado_final_curso']['total_obtenidos'] }}</td>
                        <td>{{ $estadistica['resultado_final_curso']['porcentaje_general'] }}</td>
                        <td>{{ $estadistica['resultado_final_curso']['calificacion_vigesimal_general'] }}</td>
                    </tr>
                    <tr>
                        <td>General</td>
                        <td>{{ $estadistica['resultado_final']['total_maximos'] }}</td>
                        <td>{{ $estadistica['resultado_final']['total_obtenidos'] }}</td>
                        <td>{{ $estadistica['resultado_final']['porcentaje_general'] }}</td>
                        <td>{{ $estadistica['resultado_final']['calificacion_vigesimal_general'] }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    @endforeach
</body>
</html>