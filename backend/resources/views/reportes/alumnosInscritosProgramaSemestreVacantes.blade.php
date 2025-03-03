<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            padding: 0;
            font-size: 12px;
        }

        .container {
            width: 100%;
            padding: 10px;
        }

        .header-2 {
            text-align: center;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid black;
        }

        .header-2 h1 {
            margin: 0;
            font-size: 16px;
        }

        .header-2 p {
            margin: 5px 0;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }

        table,
        th,
        td {
            border: 1px solid black;
        }

        th,
        td {
            padding: 10px;
            text-align: center;
        }

        th {
            background-color: #f2f2f2;
            font-weight: bold;
        }

        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 10px;
            font-size: 10px;
            border-top: 1px solid black;
        }
    </style>
</head>

<body>
    @include('reportes.encabezado')
    <div class="container">
        <div class="header-2">
            <h1>{{ $title }} {{ $semestre }}</h1>

        </div>
        <table>
            <thead>
                <tr>
                    <th>Programa</th>
                    <th>Vacantes Disponibles</th>
                    <th>Postulantes Inscritos</th>
                    <th>Porcentaje de Cumplimiento</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($reporte as $item)
                    <tr>
                        <td>{{ $item['programa'] }}</td>
                        <td>{{ $item['vacantes'] }}</td>
                        <td>{{ $item['total_postulantes'] }}</td>
                        <td>{{ $item['porcentaje_cumplimiento'] }}%</td>
                    </tr>
                @endforeach
            </tbody>
        </table>
        <div class="footer">
            <p><strong>Universidad Nacional Mayor de San Marcos - Facultad de Ingeniería Industrial</strong></p>
            <p>Unidad de Postgrado</p>
            <p>Fecha de generación: {{ \Carbon\Carbon::now()->format('d/m/Y') }}</p>
            <p><em>Reporte generado automáticamente por el sistema</em></p>
        </div>
    </div>
</body>

</html>
