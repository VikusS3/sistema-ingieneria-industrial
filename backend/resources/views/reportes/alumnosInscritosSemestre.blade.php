<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte de Alumnos Inscritos</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 15px;
            background-color: #ffffff;
            color: #333;
        }

        .report-title {
            font-size: 1.4em;
            color: #555;
            text-align: center;
            margin-top: -10px;
            text-transform: uppercase
        }

        .table-container {
            width: 100%;
            overflow-x: auto;
            margin-top: 16px
        }

        table {
            width: 100%;
            border-collapse: collapse;
            page-break-inside: auto;
        }

        thead {
            background-color: #09032e;
            color: white;
        }

        tr {
            page-break-inside: avoid;
            page-break-after: auto;
        }

        td,
        th {
            border: 1px solid #000;
            padding: 5px;
            font-size: 10px;
            text-align: center;
        }

        tr:nth-child(even) {
            background-color: #f7f7f7;
        }

        tr:hover {
            background-color: #f1f1f1;
        }

        .footer {
            text-align: center;
            margin-top: 20px;
            font-size: 0.8em;
            color: #777;
        }
    </style>
</head>

<body>

    <!-- Encabezado del reporte -->
    @include('reportes.encabezado')



    <div class="report-title">Reporte de Alumnos Inscritos Semestre {{ $semestre }}</div>

    <div class="table-container">
        <table>
            <thead>
                <tr>
                    <th>A.Paterno</th>
                    <th>A.Materno</th>
                    <th>Nombres</th>
                    <th>Dni</th>
                    <th>Correo Electrónico</th>
                    <th>Celular</th>

                </tr>
            </thead>
            <tbody>
                @foreach ($alumnos as $alumno)
                    <tr>
                        <td>{{ $alumno->apellido_paterno }}</td>
                        <td>{{ $alumno->apellido_materno }}</td>
                        <td>{{ $alumno->nombres }}</td>
                        <td>{{ $alumno->nro_documento }}</td>
                        <td>{{ $alumno->correo_electronico }}</td>
                        <td>{{ $alumno->telefono_celular }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>

    </div>

    <div class="record-count" style="text-align: right; margin-top: 10px; font-size: 30px; color: #555;">
        <p><strong>Cantidad de Alumnos Inscritos:</strong> {{ $cantidad }}</p>
    </div>

    <div class="footer">

        <p>Universidad Nacional Mayor de San Marcos - Facultad de Ingeniería</p>
        <p>Unidad de Postgrado</p>
        <p>Fecha: {{ \Carbon\Carbon::now()->format('d/m/Y') }}</p>
        <p>Reporte generado automáticamente por el sistema</p>
    </div>
</body>

</html>
