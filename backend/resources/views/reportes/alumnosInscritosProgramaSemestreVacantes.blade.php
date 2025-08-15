<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            padding: 0;
            font-size: 11px;
            color: #333;
        }

        .container {
            width: 100%;
        }

        .header-2 {
            text-align: center;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #000;
        }

        .header-2_info {
            text-align: center;
            margin-top: 10px;
        }

        .header-2 h1 {
            margin: 0;
            font-size: 14px;
            text-transform: uppercase;
        }

        .header-2 p {
            margin: 5px 0;
            font-size: 10px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
            font-size: 10px;
        }

        table,
        th,
        td {
            border: 1px solid #000;
        }

        th,
        td {
            padding: 6px;
            text-align: center;
        }

        th {
            background-color: #09032e;
            color: #fff;
        }

        .resumen {
            border: 1px solid #000;
            padding: 10px;
            background-color: #f9f9f9;
            width: 50%;
            margin: 0 auto 30px auto;
        }

        .resumen h3 {
            margin: 0 0 10px 0;
            font-size: 12px;
            text-align: center;
            border-bottom: 1px solid #ccc;
            padding-bottom: 5px;
        }

        .resumen p {
            margin: 5px 0;
            font-size: 10px;
        }

        .footer {
            text-align: center;
            font-size: 9px;
            border-top: 1px solid #000;
            padding-top: 10px;
        }
    </style>
</head>

<body>
    @include('reportes.encabezado')
    <div class="container">
        <div class="header-2">
            <h1>{{ $title }} - {{ $semestre }}</h1>
            <div class="header-2__info">
                <p>
                    <span class="inline">Fecha y hora de Reporte: {{ $date }}  {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</span>
                    
                    <!-- <span class="inline">Hora de Generación:
                        {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</span> -->
                </p>
            </div>
        </div>

        <table>
            <thead>
                <tr>
                    <th>Programa</th>
                    <th>Vacantes Disponibles</th>
                    <th>Postulantes Inscritos</th>
                    <th>Vacantes x Cubrir</th>
                    <th>Nivel de Cumplimiento</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($reporte as $item)
                    <tr>
                        <td>{{ $item['programa'] }}</td>
                        <td>{{ $item['vacantes'] }}</td>
                        <td>{{ $item['total_postulantes'] }}</td>
                        <td>{{ $item['vacantes_faltantes'] }}</td>
                        <td>{{ $item['porcentaje_cumplimiento'] }}%</td>
                    </tr>
                @endforeach
            </tbody>
        </table>

        <div class="resumen">
            <h3>Resumen General</h3>
            <p><strong>Total Vacantes:</strong> {{ $total_vacantes }}</p>
            <p><strong>Total Postulantes:</strong> {{ $total_postulantes }}</p>
            <p><strong>Vacantes Faltantes:</strong> {{ $vacantes_faltantes }}</p>
            <p><strong>Nivel Total de Cumplimiento:</strong> {{ $total_porcentaje_cumplimiento }}%</p>
        </div>

        <div class="footer">
            <p><strong>Universidad Nacional Mayor de San Marcos - Facultad de Ingeniería Industrial</strong></p>
            <p>Unidad de Posgrado</p>
            <!-- <p>Fecha de generación: {{ \Carbon\Carbon::now('America/Lima')->format('d/m/Y') }}</p> -->
            <p><em>Reporte generado automáticamente por el sistema</em></p>
        </div>
    </div>
</body>

</html>
