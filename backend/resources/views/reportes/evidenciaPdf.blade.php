<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Ficha Técnica de Actividad</title>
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

        .header-1 h1 {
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
        <h1>Ficha Técnica de Actividad</h1>
        <span>
            <strong>
                Actividad ID: {{ $actividad->id }}
            </strong>
        </span>
    </div>

    <div class="container">
        <!-- Información General -->
        <div class="section">
            <h2>Datos Generales</h2>
            <table class="table">
                <tr>
                    <th>Empleado Responsable</th>
                    <td>{{ $actividad->nombre_empleado }}</td>
                </tr>
                <tr>
                    <th>Fecha de la Actividad</th>
                    <td>{{ \Carbon\Carbon::parse($actividad->fecha_actividad)->format('d/m/Y') }}</td>
                </tr>
                <tr>
                    <th>Tipo de Actividad</th>
                    <td>{{ $actividad->tipo_actividad }}</td>
                </tr>
                <tr>
                    <th>Estado</th>
                    <td>{{ ucfirst($actividad->estado) }}</td>
                </tr>
                <tr>
                    <th>Responsable de Supervisión</th>
                    <td>{{ $actividad->responsable_supervision }}</td>
                </tr>
            </table>
        </div>

        <!-- Descripción -->
        <div class="section">
            <h2>Descripción de la Actividad</h2>
            <table class="table">
                <tr>
                    <th>Descripción</th>
                    <td>{{ $actividad->descripcion }}</td>
                </tr>
                @if ($actividad->observaciones)
                    <tr>
                        <th>Observaciones</th>
                        <td>{{ $actividad->observaciones }}</td>
                    </tr>
                @endif
            </table>
        </div>

        <!-- Evidencias -->
        <div class="section">
            <h2>Evidencias</h2>
            <table class="table">
                <tr>
                    <th>PDF</th>
                    <td>
                        @if ($actividad->evidencia_pdf)
                            Hay evidencia en PDF
                        @else
                            No se adjuntó evidencia en PDF
                        @endif
                    </td>
                </tr>
                <tr>
                    <th>Imagen</th>
                    <td>
                        @if ($actividad->evidencia_imagen)
                            Hay evidencia en Imagen
                        @else
                            No se adjuntó evidencia en Imagen
                        @endif
                    </td>
                </tr>
                <tr>
                    <th>Enlace</th>
                    <td>
                        @if ($actividad->evidencia_enlace)
                            {{ $actividad->evidencia_enlace }}
                        @else
                            No se proporcionó enlace
                        @endif
                    </td>
                </tr>
            </table>
        </div>
    </div>

    <div class="footer">
        &copy; {{ date('Y') }} Sistema de Control de Actividades - Auditoría Interna
        <div>
            <p>
                <span>Fecha de Reporte: {{ $date }}</span>
                -
                <span>Hora de Generación: {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</span>
            </p>
        </div>
    </div>
</body>

</html>
