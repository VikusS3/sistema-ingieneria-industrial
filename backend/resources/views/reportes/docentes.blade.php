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
            border-bottom: 2px solid #4CAF50;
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
            color: #4CAF50;
            margin-bottom: 10px;
        }

        /* Estilo de la tabla */
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }

        th,
        td {
            padding: 12px;
            border: 1px solid #ddd;
        }

        th {
            background-color: #4CAF50;
            color: white;
            font-weight: normal;
            text-align: left;
        }

        tr:nth-child(even) {
            background-color: #f9f9f9;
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

    <h2>Reporte de Docentes</h2>

    <!-- Tabla de docentes -->
    <table>
        <thead>
            <tr>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Correo</th>
                <th>Teléfono</th>
                <th>Estado</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($docentes as $docente)
                <tr>
                    <td>{{ $docente->nombre }}</td>
                    <td>{{ $docente->apellido }}</td>
                    <td>{{ $docente->email }}</td>
                    <td>{{ $docente->telefono }}</td>
                    <td>{{ $docente->estado == 0 ? 'Activo' : 'Inactivo' }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <!-- Pie de página -->
    <div class="footer">
        <p>Universidad Nacional Mayor de San Marcos - Facultad de Ingeniería</p>
        <p>Unidad de Postgrado</p>
        <p>Fecha: {{ \Carbon\Carbon::now()->format('d/m/Y') }}</p>
        <p>Reporte generado automáticamente por el sistema</p>
    </div>
</body>

</html>
