<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            font-size: 12px;
        }

        .container {
            width: 100%;
            padding: 10px;
        }

        .title {
            text-align: center;
            font-size: 16px;
            font-weight: bold;
        }

        .date {
            text-align: right;
            font-size: 12px;
            margin-bottom: 10px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }

        table,
        th,
        td {
            border: 1px solid black;
        }

        th,
        td {
            padding: 8px;
            text-align: left;
        }

        th {
            background-color: #f2f2f2;
            font-weight: bold;
        }
    </style>
</head>

<body>

    <!-- Encabezado del reporte -->
    @include('reportes.encabezado')

    <div class="container">
        <div class="title">{{ $title }}</div>
        <div class="date">Fecha: {{ $date }}</div>

        <table>
            <tr>
                <th>Docente</th>
                <td>{{ $reporte['docente'] }}</td>
            </tr>
            <tr>
                <th>Curso</th>
                <td>{{ $reporte['curso'] }}</td>
            </tr>
            <tr>
                <th>Ciclo</th>
                <td>{{ $reporte['ciclo'] }}</td>
            </tr>
            <tr>
                <th>Programa</th>
                <td>{{ $reporte['programa'] }}</td>
            </tr>
            <tr>
                <th>Porcentaje de Cumplimiento</th>
                <td>{{ $reporte['porcentaje_cumplimiento'] }}</td>
            </tr>
        </table>
    </div>

</body>

</html>
