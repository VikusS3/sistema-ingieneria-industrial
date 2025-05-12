<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: "Arial", sans-serif;
            font-size: 12px;
            margin: 20px;
            color: #333;
        }

        .title {
            text-align: center;
            font-size: 16px;
            font-weight: bold;
            text-transform: uppercase;
            margin-bottom: 10px;
        }

        .date {
            text-align: right;
            font-size: 12px;
            font-style: italic;
            margin-bottom: 20px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }

        table,
        th,
        td {
            border: 1px solid #000;
        }

        th {
            background-color: #004080;
            color: #fff;
            padding: 8px;
            font-weight: bold;
            text-align: center;
        }

        td {
            padding: 8px;
            background-color: #f9f9f9;
            text-align: center;
        }

        .footer {
            margin-top: 30px;
            text-align: center;
            font-size: 12px;
            font-style: italic;
            color: #555;
            border-top: 1px solid #ccc;
            padding-top: 10px;
        }

        .inline {
            font-weight: bold;
        }
    </style>
</head>

<body>

    <!-- Encabezado del reporte -->
    @include('reportes.encabezado')

    <div class="title">{{ $title }} {{ $semestre }}</div>
    <div class="date">Fecha: {{ $date }}</div>
    {{-- 
    <table>
        <thead>
            <tr>
                <th>#</th>
                <th>Docente</th>
                <th>Programa</th>
                <th>Ciclo</th>
                <th>Curso</th>
                <th>Clases Dictadas</th>
                <th>% Cumplimiento</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($reporte as $index => $fila)
                <tr>
                    <td>{{ $index + 1 }}</td>
                    <td style="text-align: left;">{{ $fila['docente'] }}</td>
                    <td style="text-align: left;">{{ $fila['programa'] }}</td>
                    <td>{{ $fila['ciclo'] }}</td>
                    <td style="text-align: left;">{{ $fila['curso'] }}</td>
                    <td>{{ $fila['clases_dictadas'] }}</td>
                    <td><strong>{{ $fila['porcentaje_cumplimiento'] }}</strong></td>
                </tr>
            @endforeach
        </tbody>
    </table>
    <br><br> --}}
    <h4>Promedios por Programa</h4>
    <table>
        <thead>
            <tr>
                <th>Programa</th>
                <th>Promedio de Cumplimiento</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($promedios_por_programa as $fila)
                <tr>
                    <td style="text-align: left;">{{ $fila['programa'] }}</td>
                    <td><strong>{{ $fila['promedio'] }}</strong></td>
                </tr>
            @endforeach
            <tr>
                <td style="text-align: left;"><strong>Promedio General</strong></td>
                <td><strong>{{ $promedio_general }}</strong></td>
            </tr>
        </tbody>
    </table>

    <div class="footer">
        <p>Universidad Nacional Mayor de San Marcos - Facultad de Ingeniería</p>
        <p>Unidad de Postgrado</p>
        <p>
            <span class="inline">Fecha de Reporte: {{ $date }}</span> -
            <span class="inline">Hora de Generación: {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</span>
        </p>
    </div>

</body>

</html>
