<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ficha Técnica de Solicitud de Mesa de Ayuda</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f9f9f9;
        }

        .container {
            width: 90%;
            margin: auto;
        }

        .header {
            background-color: #ffffff;
            color: black;
            padding: 10px 20px;
            text-align: center;
        }

        .header-1 {
            background-color: #003366;
            color: white;
            padding: 10px 20px;
            text-align: center;
        }

        .header h1 {
            margin: 0;
        }

        .section {
            background: white;
            margin: 20px 0;
            padding: 20px;
            border: 1px solid #ddd;
            border-radius: 5px;
        }

        .section h2 {
            background-color: #003366;
            color: white;
            padding: 10px;
            margin: -20px -20px 20px -20px;
            font-size: 18px;
            border-top-left-radius: 5px;
            border-top-right-radius: 5px;
        }

        .table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }

        .table th,
        .table td {
            padding: 8px 12px;
            text-align: left;
            border: 1px solid #ddd;
        }

        .table th {
            background-color: #f2f2f2;
        }

        .footer {
            text-align: center;
            font-size: 12px;
            color: #666;
            margin-top: 20px;
            padding: 10px 0;
        }
    </style>
</head>

<body>
    @include('reportes.encabezado')
    <div class="header-1">
        <h1>Ficha Técnica de Solicitud</h1>
        <span>
            <strong>
                Codigo de Solicitud: {{ $solicitud->codigo }}
            </strong>
        </span>
    </div>

    <div class="container">
        <!-- Datos del Solicitante -->
        <div class="section">
            <h2>Datos del Solicitante</h2>
            <table class="table">
                <tr>
                    <th>Nombres y Apellidos</th>
                    <td>{{ $solicitud->nombres_apellidos }}</td>
                </tr>
                <tr>
                    <th>Correo</th>
                    <td>{{ $solicitud->correo }}</td>
                </tr>
                <tr>
                    <th>Número de Celular</th>
                    <td>{{ $solicitud->numero_celular }}</td>
                </tr>
                <tr>
                    <th>Tipo de Usuario</th>
                    <td>{{ $solicitud->tipo_usuario }}</td>
                </tr>
            </table>
        </div>

        <!-- Datos de la Solicitud -->
        <div class="section">
            <h2>Datos de la Solicitud</h2>
            <table class="table">
                <tr>
                    <th>Tema</th>
                    <td>{{ $solicitud->tema }}</td>
                </tr>
                <tr>
                    <th>Descripción</th>
                    <td>{{ $solicitud->descripcion }}</td>
                </tr>
                <tr>
                    <th>Prioridad</th>
                    <td>{{ $solicitud->prioridad }}</td>
                </tr>
                <tr>
                    <th>Fecha de Registro</th>
                    <td>{{ $solicitud->created_at }}</td>
                </tr>
                <tr>
                    <th>Fecha y Hora de Atención</th>
                    <td>{{ $solicitud->fecha_hora_atencion }}</td>
                </tr>
                <tr>
                    <th>Estado</th>
                    <td>{{ $solicitud->estado }}</td>
                </tr>
            </table>
        </div>

        <!-- Atención Técnica -->
        <div class="section">
            <h2>Atención Técnica</h2>
            <table class="table">
                <tr>
                    <th>Atendido Por</th>
                    <td>{{ $solicitud->atendido_por }}</td>
                </tr>
                <tr>
                    <th>Información del Técnico</th>
                    <td>{{ $solicitud->informacion_de_tecnico }}</td>
                </tr>
                <tr>
                    <th>Calificación</th>
                    <td>{{ $solicitud->calificacion }}</td>
                </tr>
            </table>
        </div>
    </div>

    <div class="footer">
        &copy; {{ date('Y') }} Sistema de Ingeniería Industrial Postgrado - UNMSM
        <div>
            <p>
                <span class="inline">Fecha de Reporte: {{ $date }}</span>
                -
                <span class="inline">Hora de Generación:
                    {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</span>
            </p>
        </div>
    </div>
</body>

</html>
