<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: "Arial", sans-serif;
            font-size: 12px;
            margin: 20px;
            padding: 0;
            color: #333;
        }

        .container {
            width: 100%;
            padding: 20px;
            border: 1px solid #ccc;
            border-radius: 10px;
        }

        .title {
            text-align: center;
            font-size: 18px;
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

        th,
        td {
            padding: 10px;
            text-align: left;
        }

        th {
            background-color: #004080;
            color: #ffffff;
            text-align: center;
        }

        td {
            background-color: #f9f9f9;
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

        .section-title {
            font-weight: bold;
            font-size: 14px;
            margin-top: 15px;
        }
    </style>
</head>

<body>

    <!-- Encabezado del reporte -->
    @include('reportes.encabezado')

    <div class="container">
        <div class="title">{{ $title }}</div>
        <div class="date">Fecha: {{ $date }}</div>

        <div class="section-title">Datos del Curso y Docente</div>
        <table>
            <tr>
                <th width="30%">Programa</th>
                <td>{{ $reporte['programa'] }}</td>
            </tr>
            <tr>
                <th>Ciclo</th>
                <td>{{ $reporte['ciclo'] }}</td>
            </tr>
            <tr>
                <th>Curso</th>
                <td>{{ $reporte['curso'] }}</td>
            </tr>
            <tr>
                <th>Docente</th>
                <td>{{ $reporte['docente'] }}</td>
            </tr>
            <tr>
                <th>Clases Dictadas</th>
                <td>{{ $reporte['clases_dictadas'] }} (el porcentaje se calcula sobre estas clases)</td>
            </tr>
            <tr>
                <th>Porcentaje de Cumplimiento</th>
                <td><strong>{{ $reporte['porcentaje_cumplimiento'] }}</strong></td>
            </tr>
        </table>
    </div>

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
