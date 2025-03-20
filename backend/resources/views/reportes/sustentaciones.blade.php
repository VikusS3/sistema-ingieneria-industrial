<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte de Sustentaciones</title>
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
        }

        table {
            width: 100%;
            border-collapse: collapse;
            page-break-inside: auto;
        }

        thead {
            background-color: #09032e;
            color: white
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

    <!-- Logo de la Universidad Nacional Mayor de San Marcos (izquierda) -->
    @include('reportes.encabezado')

    <div class="main-content">
        <h1 class="report-title">{{ $title }}</h1>

        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Nombre del Sustentador</th>
                        <th>Grado a Sustentar</th>
                        <th>Mención</th>
                        <th>Nombre de la Tesis</th>
                        <th>Día</th>
                        <th>Hora</th>
                        <th>Lugar</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($sustentaciones as $sustentacion)
                        <tr>
                            <td>{{ $sustentacion->nombre_sustentador }}</td>
                            <td>{{ $sustentacion->grado_sustentar }}</td>
                            <td>{{ $sustentacion->mencion }}</td>
                            <td>{{ $sustentacion->nombre_tesis }}</td>
                            <td>{{ \Carbon\Carbon::parse($sustentacion->dia)->format('d/m/Y') }}</td>
                            <td>{{ \Carbon\Carbon::parse($sustentacion->hora)->format('H:i') }}</td>
                            <td>{{ $sustentacion->lugar }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </div>


    <div class="footer">
        <p>Universidad Nacional Mayor de San Marcos - Facultad de Ingeniería</p>
        <p>Unidad de Postgrado</p>
        <div>
            <p>
                <span class="inline">Fecha de Reporte: {{ $date }}</span>
                -
                <span class="inline">Hora de Generación:
                    {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</span>
            </p>
        </div>
        <p>Reporte generado automáticamente por el sistema</p>
    </div>
</body>

</html>
