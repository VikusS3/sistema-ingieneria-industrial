<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, Helvetica, sans-serif, serif;
            margin: 0;
            padding: 20px;
            font-size: 12px;
            line-height: 1.5;
        }

        .container {
            width: 80%;
            margin: 0 auto;
            padding: 20px;
            border: 1px solid #ddd;
            box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
        }

        .header {
            text-align: center;
            margin-bottom: 20px;
        }

        .header h1 {
            font-size: 22px;
            margin-bottom: 10px;
        }

        .header p {
            font-size: 14px;
            color: #555;
        }

        .table {
            width: 100%;
            border-spacing: 0;
            margin-bottom: 20px;
        }

        .table th,
        .table td {
            border: 1px solid #000;
            padding: 10px;
            text-align: center;
        }

        .table th {
            background-color: #f2f2f2;
        }

        .table tr:nth-child(even) {
            background-color: #f9f9f9;
        }

        .footer {
            text-align: center;
            font-size: 12px;
            margin-top: 30px;
            padding-top: 15px;
            border-top: 1px solid #ddd;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <h1>{{ $title }}</h1>
        </div>

        @if (isset($estadisticas['estadisticas_evaluacion']) && count($estadisticas['estadisticas_evaluacion']) > 0)
            <h3>Estadísticas de Evaluación</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Pregunta</th>
                        <th>Máximo</th>
                        <th>Obtenido</th>
                        <th>Porcentaje</th>
                        <th>Calificación Vigesimal</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($estadisticas['estadisticas_evaluacion'] as $estadistica)
                        <tr>
                            <td>{{ $estadistica['pregunta'] ?? 'N/A' }}</td>
                            <td>{{ $estadistica['maximo'] ?? 'N/A' }}</td>
                            <td>{{ $estadistica['obtenido'] ?? 'N/A' }}</td>
                            <td>{{ $estadistica['porcentaje'] ?? 'N/A' }}</td>
                            <td>{{ $estadistica['calificacion_vigesimal'] ?? 'N/A' }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        @else
            <p><strong>No hay datos disponibles para la evaluación.</strong></p>
        @endif

        @isset($estadisticas['resultado_final_evaluacion'])
            <h3>Resultado Final de Evaluación</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Total Máximos</th>
                        <th>Total Obtenidos</th>
                        <th>Porcentaje General</th>
                        <th>Calificación Vigesimal General</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{{ $estadisticas['resultado_final_evaluacion']['total_maximos'] ?? 'N/A' }}</td>
                        <td>{{ $estadisticas['resultado_final_evaluacion']['total_obtenidos'] ?? 'N/A' }}</td>
                        <td>{{ $estadisticas['resultado_final_evaluacion']['porcentaje_general'] ?? 'N/A' }}</td>
                        <td>{{ $estadisticas['resultado_final_evaluacion']['calificacion_vigesimal_general'] ?? 'N/A' }}
                        </td>
                    </tr>
                </tbody>
            </table>
        @endisset
    </div>

    <div class="footer">
        <p>Reporte generado automáticamente por el sistema.</p>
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
