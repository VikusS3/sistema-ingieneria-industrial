<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte de Sílabus</title>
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



    <div class="report-title">
        {{ $title }}
    </div>

    <div class="table-container">
        <table>
            <thead>
                <tr>
                    <th>Unidad de posgrado</th>
                    <th>Vacantes</th>
                    <th>Inscritos</th>
                    <th>Nivel de Cumplimiento</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($reporte->sortByDesc(function ($reporte) {
        return ($reporte->postulantes_posgrado / $reporte->vacantes_posgrado) * 100;
    }) as $reporte)
                    <tr>
                        <td>{{ $reporte->unidad_posgrado }}</td>
                        <td>{{ $reporte->vacantes_posgrado }}</td>
                        <td>{{ $reporte->postulantes_posgrado }}</td>
                        <td>{{ number_format(($reporte->postulantes_posgrado / $reporte->vacantes_posgrado) * 100, 2) }}%
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <div class="footer">
        <p>Universidad Nacional Mayor de San Marcos - Facultad de Ingeniería</p>
        <p>Unidad de Posgrado</p>
        <div>
            <p>
                <span class="inline">Fecha y Hora de Reporte: {{ $date }}   {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</span>
                
                <!-- <span class="inline">Hora de Generación:
                   </span> -->
            </p>
        </div>
        <p>Reporte generado automáticamente por el sistema</p>
    </div>
</body>

</html>
