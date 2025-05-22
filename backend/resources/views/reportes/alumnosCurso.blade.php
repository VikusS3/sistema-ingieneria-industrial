<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte de Alumnos por Curso</title>
    <style>
        @page {
            margin: 1cm;
        }

        body {
            font-family: Arial, sans-serif;
            font-size: 11px;
            line-height: 1.4;
            color: #34495e;
        }

        header {
            background-color: #09032e;
            color: white;
            padding: 10px 15px;
            text-align: center;
        }

        footer {
            text-align: center;
            font-size: 9px;
            color: #7f8c8d;
            margin-top: 10px;
            border-top: 1px solid #ccc;
            padding-top: 5px;
        }

        h1 {
            margin: 0;
            font-size: 16px;
        }

        .container {
            margin: 10px 0;
        }

        .info {
            margin-bottom: 10px;
            padding: 10px;
            background-color: #ecf0f1;
            border: 1px solid #bdc3c7;
            border-radius: 4px;
        }

        .info p {
            margin: 3px 0;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }

        th,
        td {
            border: 1px solid #bdc3c7;
            padding: 5px;
            font-size: 10px;
            text-align: center;
        }

        th {
            background-color: #09032e;
            color: white;
            font-size: 11px;
        }

        tr:nth-child(even) {
            background-color: #ecf0f1;
        }

        .highlight {
            color: #e74c3c;
            font-weight: bold;
        }

        .docente-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 5px;
        }

        .docente-table th,
        .docente-table td {
            border: 1px solid #bdc3c7;
            padding: 5px;
            font-size: 10px;
        }

        .docente-table th {
            background-color: #09032eef;
            text-align: left;
            width: 25%;
        }

        .firma-cell {
            height: 50px;
            text-align: center;
        }
    </style>
</head>

<body>

    <header>
        <h1>Reporte de Asistencia</h1>
    </header>

    <div class="container">
        <div class="info">
            <p><strong>Programa:</strong>
                @switch($filtros['cod_maestria'])
                    @case('MDE')
                        Maestría en Dirección de Empresas
                    @break

                    @case('MII')
                        Maestría en Ingeniería Industrial
                    @break

                    @case('MPRLA')
                        Maestría en Prevención de Riesgos Laborales y Ambientales
                    @break

                    @case('MSCM')
                        Maestría en Supply Chain Management
                    @break

                    @case('MPM')
                        Maestría en Project Management
                    @break

                    @case('DII')
                        Doctorado en Ingeniería Industrial
                    @break

                    @case('DGE')
                        Doctorado en Gerencia de Empresas
                    @break

                    @default
                        {{ $filtros['cod_maestria'] }}
                @endswitch
            </p>
            <p><strong>Semestre:</strong>
                {{ substr($filtros['cod_semestre'], 0, 4) . '-' . substr($filtros['cod_semestre'], 4, 1) }}</p>
            <p><strong>Ciclo:</strong>
                {{ $filtros['num_ciclo_ano_asig'] }}
                -
                {{ $filtros['cod_seccion'] == '1' ? 'A' : ($filtros['cod_seccion'] == '2' ? 'B' : ($filtros['cod_seccion'] == '3' ? 'C' : 'D')) }}
            </p>
            <p><strong>Nombre de la Asignatura:</strong> {{ $nombre_asignatura }}</p>
        </div>

        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Código</th>
                    <th>Apellidos y Nombres</th>
                    <th>Firma del Alumno</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($alumnos as $index => $alumno)
                    <tr>
                        <td>{{ $index + 1 }}</td>
                        <td>{{ $alumno->cod_alumno }}</td>
                        <td>{{ $alumno->ape_paterno }} {{ $alumno->ape_materno }}, {{ $alumno->nom_alumno }}</td>
                        <td></td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <div class="container">
        <div class="info">
            <h2 style="font-size: 13px; margin-bottom: 5px;">Datos del Docente</h2>
            <table class="docente-table">
                <tr>
                    <th>Nombre del Docente</th>
                    <td colspan="3"></td>
                </tr>
                <tr>
                    <th>Tema</th>
                    <td colspan="3"></td>
                </tr>
                <tr>
                    <th>Hora de Ingreso</th>
                    <td></td>
                    <th>Hora de Salida</th>
                    <td></td>
                </tr>
                <tr>
                    <th>Fecha</th>
                    <td></td>
                    <th>Firma</th>
                    <td class="firma-cell"></td>
                </tr>
            </table>
        </div>
    </div>

    <footer>
        Generado el {{ date('d/m/Y') }} a las {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }} |
        Sistema de Gestión de Alumnos
    </footer>

</body>

</html>
