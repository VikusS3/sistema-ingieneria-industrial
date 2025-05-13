<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte de Docentes</title>
    <style>
        /* Configuración general */
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #ffffff;
            color: #333;
        }

        /* Encabezado y logotipo */
        .header {
            display: flex;
            align-items: center;
            margin-bottom: 20px;

            padding-bottom: 10px;
        }

        .header img {
            width: 70px;
            margin-right: 20px;
        }

        .header .title {
            font-size: 20px;
            font-weight: bold;
            color: #333;
        }

        /* Estilo para título principal */
        h2 {
            text-align: center;
            font-size: 24px;
            color: #000;
            margin-bottom: 10px;
        }

        /* Estilo de la tabla */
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


        /* Estilo del pie de página */
        .footer {
            text-align: center;
            font-size: 14px;
            color: #666;
            margin-top: 30px;
            border-top: 1px solid #ddd;
            padding-top: 10px;
        }
    </style>
</head>

<body>
    <!-- Encabezado con logotipo y título -->
    @include('reportes.encabezado', ['titulo' => 'Reporte de Docentes'])

    <h2>REPORTE DE DOCENTES</h2>

    <!-- Tabla de docentes -->
    <table class="table-container">
        <thead>
            <tr>
                <th>
                    #
                </th>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Correo</th>
                <th>Teléfono</th>
                <th>Grado</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($docentes as $docente)
                <tr>
                    <td>{{ $loop->iteration }}</td>
                    <td>{{ $docente->nombre }}</td>
                    <td>{{ $docente->apellido }}</td>
                    <td>{{ $docente->email }}</td>
                    <td>{{ $docente->telefono }}</td>
                    <td>{{ $docente->grado_academico }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <!-- Pie de página -->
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
