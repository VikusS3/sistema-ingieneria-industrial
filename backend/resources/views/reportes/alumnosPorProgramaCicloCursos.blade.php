<!DOCTYPE html>
<html>

<head>
    <title>Reporte de Alumnos por Programa y Cursos</title>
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
            margin-bottom: 20px;
        }

        footer {
            text-align: center;
            font-size: 9px;
            color: #7f8c8d;
            margin-top: 20px;
            border-top: 1px solid #ccc;
            padding-top: 5px;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            width: 100%;
        }

        h1 {
            margin: 0;
            font-size: 18px;
        }

        .container {
            margin: 10px 0;
        }

        .info {
            margin-bottom: 15px;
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
            margin-bottom: 20px;
        }

        th,
        td {
            border: 1px solid #bdc3c7;
            padding: 8px;
            font-size: 10px;
            text-align: left;
        }

        th {
            background-color: #09032e;
            color: white;
            font-size: 11px;
            text-align: center;
        }

        tr:nth-child(even) {
            background-color: #ecf0f1;
        }

        .alumno-row {
            background-color: #e0e6ea;
            font-weight: bold;
            color: #09032e;
        }

        .curso-info {
            font-size: 9px;
            /* Fuente un poco más pequeña para la información combinada */
            color: #555;
        }
    </style>
</head>

<body>
    <header>
        <h1>REPORTE DE ALUMNOS MATRICULADOS</h1>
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
            <p><strong>Fecha del Reporte:</strong> {{ \Carbon\Carbon::now('America/Lima')->format('d/m/Y H:i') }}</p>
        </div>

        @forelse($alumnos as $alumno)
            <table>
                <thead>
                    <tr class="alumno-row">
                        {{-- La fila del alumno abarcará 3 columnas --}}
                        <td colspan="4">
                            <strong>Alumno:</strong> {{ $alumno['nombre_completo'] }} (Código:
                            {{ $alumno['cod_alumno'] }})
                            - Año Ingreso: {{ $alumno['anio_ingreso'] }}
                        </td>
                    </tr>
                    <tr>
                        <th>Código Asignatura</th>
                        <th>Asignatura </th>
                        <th>Ciclo</th>
                        <th>Sección</th>
                    </tr>
                </thead>
                <tbody>
                    @if (count($alumno['cursos']) > 0)
                        @foreach ($alumno['cursos'] as $curso)
                            <tr>
                                <td>{{ $curso['cod_asignatura'] }}</td>
                                <td>{{ $curso['des_asignatura'] }}</td>
                                <td>{{ $curso['num_ciclo_ano_asig'] }}</td>
                                <td>
                                    @switch($curso['cod_seccion'])
                                        @case(1)
                                            A
                                        @break

                                        @case(2)
                                            B
                                        @break

                                        @case(3)
                                            C
                                        @break

                                        @case(4)
                                            D
                                        @break

                                        @default
                                            {{ $curso['cod_seccion'] }}
                                    @endswitch
                                </td>
                            </tr>
                        @endforeach
                    @else
                        <tr>
                            <td colspan="3" style="text-align: center;">No se encontraron cursos matriculados para este
                                alumno.</td>
                        </tr>
                    @endif
                </tbody>
            </table>
            @empty
                <p style="text-align: center;">No se encontraron alumnos matriculados para la maestría seleccionada.</p>
            @endforelse
        </div>

        <footer>
            <p>Generado por el Sistema de Gestión Académica</p>
        </footer>
    </body>

    </html>
