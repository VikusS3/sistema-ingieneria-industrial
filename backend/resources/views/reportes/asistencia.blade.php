<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte de Asistencia</title>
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
            color: #fff;
        }

        th,
        td {
            padding: 6px;
            text-align: center;
        }

        tr:nth-child(even) {
            background-color: #f4f4f4;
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
            border-top: 1px solid #000;
            padding-top: 10px;
            margin-top: 30px;
        }
    </style>
</head>

<body>

    @include('reportes.encabezado') {{-- Incluye encabezado institucional si lo tienes --}}

    <div class="container">

        <div class="report-title">Reporte de Asistencia</div>

        <div class="header-2__info">
            <p>
                <span class="inline">Fecha de Reporte: {{ \Carbon\Carbon::now('America/Lima')->format('d/m/Y') }}</span>
                <span class="inline">Hora de Generación:
                    {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</span>
            </p>
            <p>
                <span class="inline">Curso: {{ $curso ?? '---' }}</span>
                <span class="inline">Docente: {{ $docente ?? '---' }}</span>
            </p>
        </div>

        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Código</th>
                        <th>Nombre del Alumno</th>
                        <th>Asistencias</th>
                        <th>Total Sesiones</th>
                        <th>% Asistencia</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($resumen as $index => $alumno)
                        <tr>
                            <td>{{ $index + 1 }}</td>
                            <td>{{ $alumno['cod_alumno'] }}</td>
                            <td style="text-align: left;">{{ $alumno['nombre'] }}</td>
                            <td>{{ $alumno['asistencias'] }}</td>
                            <td>{{ $alumno['total_sesiones'] }}</td>
                            <td>{{ $alumno['porcentaje'] }}%</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </div>
</body>

</html>
