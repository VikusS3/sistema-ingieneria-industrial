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

        .title {
            text-align: center;
            margin-bottom: 20px;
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

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
            font-size: 10px;
        }

        table,
        th,
        td {
            border: 1px solid #000;
        }

        th,
        td {
            padding: 6px;
            text-align: center;
        }

        th {
            background-color: #09032e;
            color: #fff;
        }

        tr:nth-child(even) {
            background-color: #f9f9f9;
        }

        .cantidad {
            text-align: left;
            margin-bottom: 20px;
            font-size: 11px;
            font-weight: bold;
        }

        .footer {
            text-align: center;
            font-size: 9px;
            border-top: 1px solid #000;
            padding-top: 10px;
            margin-top: 30px;
        }
    </style>
</head>

<body>

    @include('reportes.encabezado')

    <div class="container">
        <div class="title">
            <h2>{{ $title }}</h2>
        </div>

        <div class="header-2__info">
            <p>
                <span class="inline">Fecha de Reporte: {{ $date }}</span>
                <span class="inline">Hora de Generación:
                    {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</span>
            </p>
        </div>

        <div class="cantidad">
            <p>Total de alumnos inscritos: {{ $cantidad }}</p>
        </div>

        <table>
            <thead>
                <tr>
                    <th>Programa</th>
                    <th>Nombres</th>
                    <th>Apellido Paterno</th>
                    <th>Apellido Materno</th>
                    <th>Bachiller</th>
                    <th>Universidad Bachiller</th>
                    <th>Cargo Actual</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($alumnos as $alumno)
                    <tr>
                        <td>{{ $alumno->programa }}</td>
                        <td>{{ $alumno->nombres }}</td>
                        <td>{{ $alumno->apellido_paterno }}</td>
                        <td>{{ $alumno->apellido_materno }}</td>
                        <td>{{ $alumno->bachiller }}</td>
                        <td>{{ $alumno->universidad_bachiller }}</td>
                        <td>{{ $alumno->cargo_actual }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>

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
