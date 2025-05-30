<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte de Total de Alumnos por Especialidad</title>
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

        .title {
            text-align: center;
            margin-bottom: 20px;
            text-transform: uppercase;
            font-size: 14px;
            font-weight: bold;
        }

        .header-2__info p {
            margin: 5px 0;
            font-size: 10px;
            text-align: center;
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

        tr:nth-child(even) {
            background-color: #f9f9f9;
        }

        .footer {
            text-align: center;
            font-size: 9px;
            border-top: 1px solid #000;
            padding-top: 10px;
            margin-top: 30px;
        }
    </style>
</head>

<body>

    @include('reportes.encabezado')

    <div class="container">
        <div class="title">REPORTE DE TOTAL DE ALUMNOS POR ESPECIALIDAD</div>

        <div class="header-2__info">
            @if (!empty($filtros['cod_semestre']))
                <p><strong>Semestre:</strong> {{ $filtros['cod_semestre'] }}</p>
            @endif
            <p><strong>Fecha de generación:</strong> {{ date('d/m/Y') }}</p>
        </div>

        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Código Maestría</th>
                    <th>Código Asignatura</th>
                    <th>Asignatura</th>
                    <th>Ciclo</th>
                    <th>Total de Alumnos</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($totales as $index => $item)
                    <tr>
                        <td>{{ $index + 1 }}</td>
                        <td>{{ $item->cod_maestria }}</td>
                        <td>{{ $item->cod_asignatura }}</td>
                        <td style="text-align: left;">{{ $item->des_asignatura }}</td>
                        <td>{{ $item->num_ciclo_ano_asig }}</td>
                        <td>{{ $item->total }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>

        <div class="footer">
            Sistema de Gestión - Facultad de Ingeniería Industrial
        </div>
    </div>

</body>

</html>
