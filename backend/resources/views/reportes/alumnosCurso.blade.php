<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte de Alumnos por Curso</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            font-size: 12px;
            line-height: 1.6;
            color: #34495e;
        }

        header {
            background-color: #09032e;
            color: white;
            padding: 15px 20px;
            text-align: center;
        }

        footer {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background-color: #ecf0f1;
            color: #7f8c8d;
            text-align: center;
            padding: 10px 0;
            font-size: 10px;
        }

        h1 {
            margin: 0;
            font-size: 20px;
        }

        .container {
            margin: 20px;
        }

        .info {
            margin-bottom: 20px;
            padding: 15px;
            background-color: #ecf0f1;
            border: 1px solid #bdc3c7;
            border-radius: 5px;
        }

        .info p {
            margin: 5px 0;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }

        th,
        td {
            border: 1px solid #bdc3c7;
            padding: 8px;
            font-size: 11px;
            text-align: center;
        }

        th {
            background-color: #09032e;
            color: white;
            font-size: 13px;
        }

        tr:nth-child(even) {
            background-color: #ecf0f1;
        }

        tr:hover {
            background-color: #dcdde1;
        }

        .highlight {
            color: #e74c3c;
            font-weight: bold;
        }
    </style>
</head>

<body>

    <header>
        <h1>Reporte de Alumnos Curso - {{ $nombre_asignatura }}</h1>
    </header>

    <div class="container">
        <div class="info">
            <p><strong>Maestría:</strong> {{ $filtros['cod_maestria'] }}</p>
            <p><strong>Semestre:</strong>
                {{ substr($filtros['cod_semestre'], 0, 4) . '-' . substr($filtros['cod_semestre'], 4, 1) }}</p>
            <p><strong>Sección:</strong> {{ $filtros['cod_seccion'] }}</p>
            <p><strong>Ciclo:</strong> {{ $filtros['num_ciclo_ano_asig'] }}</p>
            <p><strong>Código de Asignatura:</strong> {{ $filtros['cod_asignatura'] }}</p>
            <p><strong>Nombre de la Asignatura:</strong> {{ $nombre_asignatura }}</p>
        </div>

        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Código</th>
                    <th>Alumno</th>
                    <th>Año Ingreso</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($alumnos as $index => $alumno)
                    <tr>
                        <td>{{ $index + 1 }}</td>
                        <td>{{ $alumno->cod_alumno }}</td>
                        <td>{{ $alumno->ape_paterno }} {{ $alumno->ape_materno }}, {{ $alumno->nom_alumno }}</td>
                        <td>{{ $alumno->anio_ingreso }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <footer>
        <p>Generado el {{ date('d/m/Y') }} a las {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }} | Sistema
            de Gestión de Alumnos</p>
    </footer>

</body>

</html>
