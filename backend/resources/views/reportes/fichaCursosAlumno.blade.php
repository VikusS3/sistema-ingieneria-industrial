<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Ficha de Matrícula</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            font-size: 12px;
            color: #34495e;
            margin: 0;
            padding: 0;
        }

        .header-d {
            background-color: #2c3e50;
            color: white;
            padding: 15px;
            text-align: center;
        }

        .container {
            margin: 20px;
        }

        .info {
            background-color: #ecf0f1;
            padding: 15px;
            border: 1px solid #bdc3c7;
            border-radius: 5px;
            margin-bottom: 20px;
        }

        .info p {
            margin: 5px 0;
            font-size: 12px;
        }

        h2 {
            border-bottom: 2px solid #2c3e50;
            padding-bottom: 5px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
        }

        th {
            background-color: #2c3e50;
            color: white;
            padding: 8px;
            font-size: 13px;
        }

        td {
            padding: 8px;
            text-align: center;
            border: 1px solid #bdc3c7;
        }

        tr:nth-child(even) {
            background-color: #ecf0f1;
        }

        .total-row td {
            font-weight: bold;
            background-color: #dfe6e9;
        }

        footer {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background-color: #ecf0f1;
            text-align: center;
            padding: 10px;
            font-size: 10px;
            color: #7f8c8d;
        }
    </style>
</head>

<body>

    @include('reportes.encabezado')

    <header class="header-d">
        <h1>Ficha de Cursos</h1>
    </header>

    <div class="container">
        <div class="info">
            <p><strong>Nombre del Alumno:</strong> {{ $alumno['ape_paterno'] }} {{ $alumno['ape_materno'] }},
                {{ $alumno['nom_alumno'] }}</p>
            <p><strong>Código:</strong> {{ $alumno['cod_alumno'] }}</p>
            <p><strong>Correo:</strong> {{ $alumno['correo'] ?? 'No disponible' }}</p>
            <p><strong>Programa:</strong>
                @php
                    $programas = [
                        'MII' => 'Maestría en Ingeniería Industrial',
                        'MDE' => 'Maestría en Dirección de Empresas',
                        'MSCM' => 'Maestría en Supply Chain Management',
                        'MPRLA' => 'Maestría en Prevención de Riesgos Laborales y Ambientales',
                        'DII' => 'Doctorado en Ingeniería Industrial',
                        'DGE' => 'Doctorado en Gerencia de Empresas',
                        'MPM' => 'Maestría en Project Management',
                    ];
                @endphp
                {{ $programas[$alumno['cod_maestria']] ?? $alumno['cod_maestria'] }}
            </p>
            <p><strong>Semestre:</strong> {{ $alumno['cod_semestre'] }}</p>
            <p><strong>Año de Ingreso:</strong> {{ $alumno['anio_ingreso'] }}</p>
        </div>

        <h2>Cursos Matriculados</h2>
        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Código Asignatura</th>
                    <th>Nombre de la Asignatura</th>
                    <th>Sección</th>
                    <th>Créditos</th>
                    <th>Ciclo</th>
                </tr>
            </thead>
            <tbody>
                @php
                    $totalCreditos = 0;
                    function seccionLetra($num)
                    {
                        return chr(64 + intval($num));
                    }
                @endphp
                @foreach ($cursos as $index => $curso)
                    @php
                        $totalCreditos += $curso['num_creditaje'];
                    @endphp
                    <tr>
                        <td>{{ $index + 1 }}</td>
                        <td>{{ trim($curso['cod_asignatura']) }}</td>
                        <td>{{ $curso['des_asignatura'] }}</td>
                        <td>{{ seccionLetra($curso['cod_seccion']) }}</td>
                        <td>{{ $curso['num_creditaje'] }}</td>
                        <td>{{ $curso['num_ciclo_ano_asig'] }}</td>
                    </tr>
                @endforeach
                <tr class="total-row">
                    <td colspan="3">Total de Créditos</td>
                    <td colspan="3">{{ $totalCreditos }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <footer>
        <p>Generado el {{ date('d/m/Y') }} a las {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }} | Sistema
            de Gestión Académica</p>
    </footer>

</body>

</html>
