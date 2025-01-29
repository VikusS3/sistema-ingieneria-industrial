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
            font-size: 12px;
        }

        .header p {
            margin: 5px 0;
        }

        .section {
            margin-bottom: 30px;
            page-break-after: always;
            /* Forzar salto de página después de cada docente */
        }

        .section:last-child {
            page-break-after: auto;
            /* Evitar salto de página después del último docente */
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

        .table th,
        .table td {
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

        .info-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }

        .info-table th,
        .info-table td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }

        .info-table th {
            background-color: #f4f4f4;
        }
    </style>
</head>

<body>


    @foreach ($estadisticas as $docente => $estadistica)
        <div class="header">
            <h1>RESULTADOS DE LA ENCUESTA DE SATISFACCIÓN FINAL DE SEMESTRES – UPG – FII - UNMSM</h1>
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
                        <td>{{ $estadistica['maestrias'] ?? 'na' }}</td>
                    </tr>
                    <tr>
                        <th>CURSO</th>
                        <td>{{ $curso }} </td>
                    </tr>
                    <tr>
                        <th>SEMESTRE</th>
                        <td>{{ $estadistica['semestre'] ?? 'na' }}</td>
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
                        <td>{{ $estadistica['porcentaje_encuestados'] ?? 'na' }}</td>
                    </tr>
                </tbody>
            </table>

            <div class="resultado-final">
                <p><strong>Estimado Docente.</strong></p>
                <p>
                    Se le hace llegar los resultados de la Encuesta de Satisfacción a los alumnos del curso bajo su
                    cargo; como parte de las políticas de nuestra unidad de posgrado. Recomendamos que tome las medidas
                    de mejora en los distintos aspectos de su evaluación durante el desarrollo de las actividades
                    académicas:
                </p>
            </div>

            <h3>
                Evaluación del Docente
            </h3>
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

            <h3>Evaluación del Curso</h3>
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
                    @foreach ($estadistica['estadisticas_curso'] as $pregunta)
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
                        <td>{{ $estadistica['resultado_final']['calificacion_vigesimal_general'] }}</td>
                    </tr>
                </tbody>
            </table>
            <div class="resultado-final">
                <p><strong>Observaciones:</strong></p>
                <p>
                    {{ str_replace(['["', '"]'], '', $estadistica['sugerencias'] ?? 'no pre') }}
                </p>
            </div>
        </div>
    @endforeach
</body>

</html>
