<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            font-size: 12px;
        }

        .container {
            padding: 20px;
        }

        .header {
            text-align: center;
            margin-bottom: 20px;
        }

        .header h1 {
            margin: 0;
            font-size: 24px;
        }

        .header p {
            margin: 0;
            font-size: 14px;
        }

        .table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }

        .table th,
        .table td {
            border: 1px solid #000;
            padding: 8px;
            text-align: left;
        }

        .table th {
            background-color: #f2f2f2;
        }

        .footer {
            text-align: center;
            margin-top: 20px;
            font-size: 12px;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <h1>{{ $title }}</h1>
            <p>Fecha: {{ $date }}</p>
        </div>

        <h2>Estadísticas de Evaluación</h2>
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
                        <td>{{ $estadistica['pregunta'] }}</td>
                        <td>{{ $estadistica['maximo'] }}</td>
                        <td>{{ $estadistica['obtenido'] }}</td>
                        <td>{{ $estadistica['porcentaje'] }}</td>
                        <td>{{ $estadistica['calificacion_vigesimal'] }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>

        <h2>Resultado Final de Evaluación</h2>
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
                    <td>{{ $estadisticas['resultado_final_evaluacion']['total_maximos'] }}</td>
                    <td>{{ $estadisticas['resultado_final_evaluacion']['total_obtenidos'] }}</td>
                    <td>{{ $estadisticas['resultado_final_evaluacion']['porcentaje_general'] }}</td>
                    <td>{{ $estadisticas['resultado_final_evaluacion']['calificacion_vigesimal_general'] }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <div class="footer">
        <p>Reporte generado automáticamente por el sistema.</p>
    </div>
</body>

</html>
