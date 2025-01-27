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
            width: 100%;
            margin: 0 auto;
            padding: 20px;
        }

        .header {
            text-align: center;
            margin-bottom: 20px;
        }

        .header h1 {
            font-size: 18px;
            margin: 0;
        }

        .header p {
            font-size: 12px;
            margin: 0;
        }

        .table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }

        .table th,
        .table td {
            border: 1px solid #000;
            padding: 5px;
            text-align: left;
        }

        .table th {
            background-color: #f0f0f0;
            font-weight: bold;
        }

        .section {
            page-break-before: always;
        }

        .section-title {
            font-size: 14px;
            margin-bottom: 10px;
            font-weight: bold;
        }

        .footer {
            text-align: center;
            font-size: 10px;
            margin-top: 20px;
            border-top: 1px solid #000;
            padding-top: 10px;
        }

        .summary {
            margin-top: 20px;
            font-weight: bold;
        }

        .summary p {
            margin: 5px 0;
        }
    </style>
</head>

<body>
    @foreach ($estadisticas as $docente => $data)
        <div class="container section">
            <div class="header">
                <h1>{{ $title }}</h1>
                <p>Fecha: {{ $date }}</p>
            </div>

            <h2 class="section-title">Docente: {{ $docente }}</h2>
            <table class="table">
                <thead>
                    <tr>
                        <th>Sobre el Docente</th>
                        <th>Máximo</th>
                        <th>Obtenido</th>
                        <th>Porcentaje</th>
                        <th>Calificación Vigesimal</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($data['estadisticas'] as $estadistica)
                        <tr>
                            <td>{{ $estadistica['pregunta'] }}</td>
                            <td>{{ $estadistica['maximo'] }}</td>
                            <td>{{ $estadistica['obtenido'] }}</td>
                            <td>{{ $estadistica['porcentaje'] }}</td>
                            <td>{{ $estadistica['calificacion_vigesimal'] }}</td>
                        </tr>
                    @endforeach
                </tbody>
                <tfoot>
                    <tr>
                        <th colspan="1"><strong>Porcentaje del Docente:</strong></th>
                        <td>{{ $data['resultado_final']['total_maximos'] }}</td>
                        <td>{{ $data['resultado_final']['total_obtenidos'] }}</td>
                        <td>{{ $data['resultado_final']['porcentaje_general'] }}%</td>
                        <td>{{ $data['resultado_final']['calificacion_vigesimal_general'] }}</td>
                    </tr>
                </tfoot>
            </table>

            <div class="footer">
                <p>Reporte generado automáticamente por el sistema.</p>
            </div>
        </div>
    @endforeach
</body>

</html>
