<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte de Mesa de Ayuda</title>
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

    <!-- Título del reporte con mes y año dinámico -->
    <div class="report-title">
        Reporte de Eventos - {{ $mes }} / {{ $año }}
    </div>

    <div class="table-container">
        <table>
            <thead>
                <tr>
                    <th>Nombres y Apellidos</th>
                    <th>Correo</th>
                    <th>Número de Celular</th>
                    <th>Código</th>
                    <th>Tipo de Usuario</th>
                    <th>Tema</th>
                    <th>Descripción</th>
                    <th>Prioridad</th>
                    <th>Fecha y Hora de Registro</th>
                    <th>Fecha y Hora de Atención</th>
                    <th>Atendido Por</th>
                    <th>Información del Técnico</th>
                    <th>Calificación</th>
                    <th>Estado</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($solicitudes as $solicitud)
                    <tr>
                        <td>{{ $solicitud->nombres_apellidos }}</td>
                        <td>{{ $solicitud->correo }}</td>
                        <td>{{ $solicitud->numero_celular }}</td>
                        <td>{{ $solicitud->codigo }}</td>
                        <td>{{ $solicitud->tipo_usuario }}</td>
                        <td>{{ $solicitud->tema }}</td>
                        <td>{{ $solicitud->descripcion }}</td>
                        <td>{{ $solicitud->prioridad }}</td>
                        <td>{{ $solicitud->fecha_hora_registro }}</td>
                        <td>{{ $solicitud->fecha_hora_atencion }}</td>
                        <td>{{ $solicitud->atendido_por }}</td>
                        <td>{{ $solicitud->informacion_de_tecnico }}</td>
                        <td>{{ $solicitud->calificacion }}</td>

                        <td>{{ $solicitud->estado }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <div class="footer">
        <p>Universidad Nacional Mayor de San Marcos - Facultad de Ingeniería</p>
        <p>Unidad de Postgrado</p>
        <p>Fecha: {{ \Carbon\Carbon::now()->format('d/m/Y') }}</p>
        <p>Reporte generado automáticamente por el sistema</p>
    </div>
</body>

</html>
