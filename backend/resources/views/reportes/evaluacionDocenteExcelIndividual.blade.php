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
        }

        th {
            background-color: #f2f2f2;
            text-align: center;
            font-weight: bold;
        }

        td {
            text-align: center;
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

        .spacer {
            height: 15px;
            background-color: #fff;
        }

        .logo {
            width: 60px;
            height: auto;
            float: left;
        }
    </style>
</head>

<body>
    <table>

        <tr>
            <td colspan="6">
                <img src="{{ public_path('images/logoReporteUPG.jpg') }}" alt="Logo Universidad" class="logo">
                <h2><span style="color: red;">INFORME RESULTADOS </span> DE ENCUESTA</h2>

            </td>
        </tr>
        <tr>
            <td colspan="6">
                <h3>RESULTADOS - ENCUESTA DE SATISFACCION - SEMESTRE ACADEMICO {{ $semestre ?? '2024-2' }}</h3>
            </td>
        </tr>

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

            {{-- <tr>
                <td colspan="6" class="spacer"></td>
            </tr> --}}

            {{-- <tr>
                <td colspan="6" class="section-header">Datos Generales</td>
            </tr> --}}
            <tr>
                <th>PROGRAMA</th>
                <td colspan="5">{{ json_decode($maestrias)[0] }}</td>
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
                <th>SEMESTRE</th>
                <td colspan="5">{{ $semestre ?? '2024-2' }}</td>
            </tr>

            <tr>
                <th>PORCENTAJE OBTENIDO</th>
                <td colspan="5">{{ $estadistica['resultado_final']['porcentaje_general'] }}</td>
            </tr>
            <tr>
                <th>PORCENTAJE MINIMO</th>
                <td colspan="5">75.00%</td>
            </tr>
            <tr>
                <th>TOTAL ENCUESTADOS</th>
                <td colspan="5">{{ $estadistica['total_respuestas'] }}</td>
            </tr>
            <tr>
                <th>PORCENTAJE ENCUESTADOS</th>
                <td colspan="5">{{ $estadistica['porcentaje_encuestados'] ?? 'N/A' }}</td>
            </tr>

            <tr>
                <td colspan="6">
                    <p style="text-align: left;">Estimado Docente.</p>
                    <p style="text-align: left;">Se le hace llegar los resultados de la Encuesta de Satisfacción a los
                        alumnos del curso bajo su
                        cargo;
                        como parte de las políticas de nuestra unidad de posgrado. Recomendamos que tome las medidas de
                        mejora en los distintos aspectos de su evaluación durante el desarrollo de las actividades
                        académicas:</p>
                </td>
            </tr>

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
                    <td colspan="2">{{ $item['pregunta'] }}</td>
                    <td>{{ $item['maximo'] }}</td>
                    <td>{{ $item['obtenido'] }}</td>
                    <td>{{ $item['porcentaje'] }}</td>
                    <td>{{ $item['calificacion_vigesimal'] }}</td>
                </tr>
            @endforeach
            <tr style="font-weight: bold; background-color: #f9f9f9;">
                <td colspan="2">Porcentaje obtenido</td>
                <td>{{ array_sum(array_column($estadistica['estadisticas_evaluacion'], 'maximo')) }}</td>
                <td>{{ array_sum(array_column($estadistica['estadisticas_evaluacion'], 'obtenido')) }}</td>
                <td>{{ $estadistica['resultado_final_evaluacion']['porcentaje_general'] }}</td>
                <td>{{ $estadistica['resultado_final_evaluacion']['calificacion_vigesimal_general'] }}</td>
            </tr>

            <tr>
                <td colspan="6" class="section-header">Evaluación del Curso</td>
            </tr>
            @foreach ($estadistica['estadisticas_curso'] as $item)
                <tr>
                    <td colspan="2">{{ $item['pregunta'] }}</td>
                    <td>{{ $item['maximo'] }}</td>
                    <td>{{ $item['obtenido'] }}</td>
                    <td>{{ $item['porcentaje'] }}</td>
                    <td>{{ $item['calificacion_vigesimal'] }}</td>
                </tr>
            @endforeach
            <tr style="font-weight: bold; background-color: #f9f9f9;">
                <td colspan="2">Porcentaje Obtenido</td>
                <td>{{ array_sum(array_column($estadistica['estadisticas_curso'], 'maximo')) }}</td>
                <td>{{ array_sum(array_column($estadistica['estadisticas_curso'], 'obtenido')) }}</td>
                <td>{{ $estadistica['resultado_final_curso']['porcentaje_general'] }}</td>
                <td>{{ $estadistica['resultado_final_curso']['calificacion_vigesimal_general'] }}</td>
            </tr>

            <tr style="font-weight: bold; background-color: #e0e0e0;">
                <td colspan="4" style="font-weight: bold; background-color: #ffc107;">PROMEDIO TOTAL</td>
                <td style="font-weight: bold; background-color: #ffc107;">
                    {{ $estadistica['resultado_final']['porcentaje_general'] }}</td>
                <td style="font-weight: bold; background-color: #ffc107;">
                    {{ $estadistica['resultado_final']['calificacion_vigesimal_general'] }}</td>
            </tr>

            <tr>
                <td colspan="6" class="section-header">Comentarios de los Alumnos</td>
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
        @endforeach
    </table>
</body>

</html>
