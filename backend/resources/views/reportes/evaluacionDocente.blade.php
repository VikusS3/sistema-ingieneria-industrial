<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            font-size: 14px;
            margin: 10px;
            padding: 10px;
        }

        h1 {
            text-align: center;
            color: #333;
            font-weight: bold;
            margin-bottom: 20px;
        }

        .header {
            text-align: center;
            margin-bottom: 15px;
            font-size: 12px;
        }

        .header p {
            margin: 2px 0;
        }

        .section {
            margin-bottom: 25px;
            page-break-after: always;
        }

        .section:last-child {
            page-break-after: auto;
        }

        .section h2 {
            background-color: #f4f4f4;
            padding: 10px;
            border-left: 4px solid #333;
            font-size: 16px;
        }

        .table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 15px;
        }

        .table th,
        .table td {
            border: 1px solid #bbb;
            padding: 6px;
            text-align: center;
        }

        .table th {
            background-color: #eaeaea;
            font-weight: bold;
        }

        .table tr:nth-child(even) {
            background-color: #f9f9f9;
        }

        .resultado-final {
            margin-top: 15px;
            padding: 10px;
            background-color: #f4f4f4;
            border-left: 4px solid #333;
        }

        .resultado-final p {
            margin: 5px 0;
        }

        .info-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 15px;
        }

        .info-table th,
        .info-table td {
            border: 1px solid #bbb;
            padding: 6px;
            text-align: left;
        }

        .info-table th {
            background-color: #eaeaea;
            font-weight: bold;
        }
    </style>
</head>

<body>

    @foreach ($estadisticas as $docente => $estadistica)
        <div class="header">
            <h1>RESULTADOS DE LA ENCUESTA DE SATISFACCIÓN FINAL</h1>
            <p>Fecha: {{ $date }}</p>
        </div>

        <div class="section">
            @php
                $last_dash_pos = strrpos($docente, ' - ');
                $curso = substr($docente, 0, $last_dash_pos);
                $nombre_docente = substr($docente, $last_dash_pos + 3);

                $estadistica['maestrias'] = str_replace(['["', '"]'], '', $estadistica['maestrias']);
                $estadistica['maestrias'] = str_replace(
                    ['\u00cd', '\u00c1', '\u00c9', '\u00d3', '\u00da'],
                    ['Í', 'Á', 'É', 'Ó', 'Ú'],
                    $estadistica['maestrias'],
                );
            @endphp

            <table class="info-table">
                <tbody>
                    <tr>
                        <th>PROGRAMA</th>
                        <td>{{ $estadistica['maestrias'] ?? 'N/A' }}</td>
                    </tr>
                    <tr>
                        <th>CURSO</th>
                        <td>{{ $curso }}</td>
                    </tr>
                    <tr>
                        <th>SEMESTRE</th>
                        <td>{{ $estadistica['semestre'] ?? 'N/A' }}</td>
                    </tr>
                    <tr>
                        <th>PROFESOR</th>
                        <td>{{ $nombre_docente }}</td>
                    </tr>
                    <tr>
                        <th>PORCENTAJE OBTENIDO</th>
                        <td>{{ $estadistica['resultado_final']['porcentaje_general'] }}</td>
                    </tr>
                    <tr>
                        <th>PORCENTAJE MÍNIMO</th>
                        <td>{{ $estadistica['porcentaje_minimo'] ?? '75.00' }}</td>
                    </tr>
                    <tr>
                        <th>TOTAL DE ALUMNOS</th>
                        <td>{{ $estadistica['total_respuestas'] }}</td>
                    </tr>
                    <tr>
                        <th>PORCENTAJE ENCUESTADOS</th>
                        <td>{{ $estadistica['porcentaje_encuestados'] ?? 'N/A' }}</td>
                    </tr>
                </tbody>
            </table>

            <div class="resultado-final">
                <p><strong>Estimado Docente,</strong></p>
                <p>
                    Se le hace llegar los resultados de la Encuesta de Satisfacción a los alumnos del curso bajo su
                    cargo.
                    Como parte de las políticas de nuestra unidad de posgrado, recomendamos que tome medidas de mejora
                    en los distintos aspectos evaluados.
                </p>
            </div>

            <h3>Evaluación del Docente</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Pregunta</th>
                        <th>Máximo</th>
                        <th>Obtenido</th>
                        <th>Porcentaje</th>
                        <th>Calificación Vigesimal</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($estadistica['estadisticas_evaluacion'] as $pregunta)
                        <tr>
                            <td>{{ $pregunta['pregunta'] }}</td>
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
                        <td><strong>{{ $estadistica['resultado_final']['calificacion_vigesimal_general'] }}</strong></td>
                    </tr>
                </tbody>
            </table>

            <div class="resultado-final">
                <p><strong>Observaciones:</strong></p>
                <p>{{ str_replace(['["', '"]'], '', $estadistica['sugerencias'] ?? 'No hay observaciones') }}</p>
            </div>
        </div>
    @endforeach

</body>

</html>
