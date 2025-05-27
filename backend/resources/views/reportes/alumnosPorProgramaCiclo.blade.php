<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte de Alumnos por Programa y Ciclo</title>
    <style>
        body {
            font-family: "Arial", sans-serif;
            font-size: 12px;
            margin: 20px;
            padding: 0;
            color: #333;
        }

        .container {
            width: 100%;
            padding: 20px;
            border: 1px solid #ccc;
            border-radius: 10px;
        }

        .title {
            text-align: center;
            font-size: 18px;
            font-weight: bold;
            text-transform: uppercase;
            margin-bottom: 10px;
        }

        .date {
            text-align: right;
            font-size: 12px;
            font-style: italic;
            margin-bottom: 20px;
        }

        .section-title {
            font-weight: bold;
            font-size: 14px;
            margin-top: 15px;
            margin-bottom: 5px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }

        th,
        td {
            border: 1px solid #000;
            padding: 8px;
            text-align: left;
        }

        th {
            background-color: #004080;
            color: #ffffff;
            text-align: center;
        }

        td {
            background-color: #f9f9f9;
        }

        .footer {
            margin-top: 30px;
            text-align: center;
            font-size: 12px;
            font-style: italic;
            color: #555;
            border-top: 1px solid #ccc;
            padding-top: 10px;
        }

        .inline {
            font-weight: bold;
        }
    </style>
</head>

<body>

    @include('reportes.encabezado')

    <div class="container">
        <div class="title">Reporte de Alumnos por Programa y Ciclo</div>
        <div class="date">Fecha: {{ \Carbon\Carbon::now('America/Lima')->format('d-m-Y') }}</div>

        <div class="section-title">Filtros Aplicados</div>
        <table>
            <tr>
                <th>Programa (código)</th>
                <td>{{ $filtros['cod_maestria'] }}</td>
            </tr>
            <tr>
                <th>Ciclo</th>
                <td>{{ $filtros['num_ciclo_ano_asig'] }}</td>
            </tr>
        </table>

        <div class="section-title">Lista de Alumnos</div>
        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Código</th>
                    <th>Apellidos y Nombres</th>
                    <th>Año de Ingreso</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($alumnos as $index => $alumno)
                    <tr>
                        <td style="text-align: center">{{ $index + 1 }}</td>
                        <td>{{ $alumno->cod_alumno }}</td>
                        <td>{{ $alumno->ape_paterno }} {{ $alumno->ape_materno }}, {{ $alumno->nom_alumno }}</td>
                        <td style="text-align: center">{{ $alumno->anio_ingreso }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>

        @if (count($alumnos) === 0)
            <p style="text-align: center; margin-top: 20px;">No se encontraron alumnos para los filtros seleccionados.
            </p>
        @endif
    </div>

    <div class="footer">
        <p>Universidad Nacional Mayor de San Marcos - Facultad de Ingeniería</p>
        <p>Unidad de Postgrado</p>
        <p>
            <span class="inline">Fecha de Reporte: {{ \Carbon\Carbon::now('America/Lima')->format('d-m-Y') }}</span> -
            <span class="inline">Hora de Generación: {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</span>
        </p>
    </div>

</body>

</html>
