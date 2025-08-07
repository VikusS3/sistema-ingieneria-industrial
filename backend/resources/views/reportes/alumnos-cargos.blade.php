<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            padding: 0;
            font-size: 11px;
            color: #333;
        }

        .container {
            width: 100%;
        }

        .report-title {
            font-size: 14px;
            color: #000;
            text-align: center;
            margin-bottom: 10px;
            text-transform: uppercase;
        }

        .header-2__info p {
            margin: 5px 0;
            font-size: 10px;
            text-align: center;
        }

        .inline {
            display: inline-block;
            margin-right: 20px;
        }

        .table-container {
            width: 100%;
            margin-top: 16px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 10px;
            margin-bottom: 20px;
        }

        table,
        th,
        td {
            border: 1px solid #000;
        }

        thead {
            background-color: #09032e;
        }

        th,
        td {
            padding: 6px;
            text-align: center;
        }

        th {
            background-color: #09032e;
            color: white;
        }

        tr:nth-child(even) {
            background-color: #f2f2f2;
        }

        .record-count {
            text-align: left;
            margin-top: 10px;
            font-size: 11px;
            font-weight: bold;
        }

        .footer {
            text-align: center;
            font-size: 9px;
            color: #7f8c8d;
            margin-top: 10px;
            border-top: 1px solid #ccc;
            padding-top: 5px;
        }
    </style>
</head>

<body>
    @include('reportes.encabezado')

    <div class="container">
        <div class="report-title">{{ $title }}</div>

        <div class="header-2__info">
            <p>
                <span class="inline">Fecha de Reporte: {{ \Carbon\Carbon::now('America/Lima')->format('d/m/Y') }}</span>
                <span class="inline">Hora de Generación:
                    {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</span>
            </p>
        </div>

        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nombre Completo</th>
                        <th>Programa</th>
                        <th>Centro Laboral</th>
                        <th>Cargo Actual</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($alumnos as $index => $alumno)
                        <tr>
                            <td>{{ $index + 1 }}</td>
                            <td>{{ $alumno->nombre_completo }}</td>
                            <td>{{ $alumno->programa }}</td>
                            <td>{{ $alumno->centro_laboral ?? 'No especificado' }}</td>
                            <td>{{ $alumno->cargo_actual ?? 'No especificado' }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>

        <div class="record-count">
            <p><strong>Total de Registros:</strong> {{ count($alumnos) }}</p>
        </div>

        <div class="footer">
            <p><strong>Universidad Nacional Mayor de San Marcos - Facultad de Ingeniería Industrial</strong></p>
            <p>Unidad de Postgrado</p>
            <p>Fecha de generación: {{ \Carbon\Carbon::now('America/Lima')->format('d/m/Y') }} -
                {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</p>
            <p><em>Reporte generado automáticamente por el sistema</em></p>
        </div>
    </div>
</body>

</html>
