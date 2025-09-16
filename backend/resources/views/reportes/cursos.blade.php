<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 15px;
            background-color: #ffffff;
            color: #333;
        }

        .report-title {
            font-size: 1.4em;
            color: #555;
            text-align: center;
            margin-top: -10px;
            text-transform: uppercase;
        }

        .table-container {
            width: 100%;
            overflow-x: auto;
            margin-top: 16px
        }

        table {
            width: 100%;
            border-collapse: collapse;
            page-break-inside: auto;
        }

        thead {
            background-color: #09032e;
            color: white;
        }

        tr {
            page-break-inside: avoid;
            page-break-after: auto;
        }

        td,
        th {
            border: 1px solid #000;
            padding: 5px;
            font-size: 10px;
            text-align: center;
        }

        tr:nth-child(even) {
            background-color: #f7f7f7;
        }

        tr:hover {
            background-color: #f1f1f1;
        }

        .footer {
            text-align: center;
            margin-top: 20px;
            font-size: 0.8em;
            color: #777;
        }
    </style>
</head>

<body>
    <!-- Encabezado con logotipo y título -->
    @include('reportes.encabezado', ['titulo' => $title])

    <div class="report-title">Reporte de Cursos del Programa {{ $nombrePrograma }}</div>

    <div class="table-container">
        <table>
            <thead>
                <tr>
                    <th>Nro</th>
                    <th>Programa</th>
                    <th>Ciclo</th>
                    <th>Nombre del Curso</th>
                    <th>Sección</th>
                    <th>Docente</th>
                    <th>Link Meet</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($cursos as $curso)
                    @php
                        $horario = $curso->horarios->first();
                    @endphp
                    <tr>
                        <td>{{ $loop->iteration }}</td>
                        <td>{{ $curso->programa->codigo ?? 'n/a' }}</td>
                        <td>{{ $curso->ciclo }}</td>
                        <td>{{ $curso->nombre }}</td>
                        <td>{{ $curso->seccion }}</td>
                        <td>
                            @if ($horario && $horario->docente)
                                {{ $horario->docente->nombre }} {{ $horario->docente->apellido }}
                            @else
                                n/a
                            @endif
                        </td>
                        <td>
                            {{ $horario->link_meet ?? 'n/a' }}
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <!-- Pie de página -->
    <div class="footer">
        <p>Universidad Nacional Mayor de San Marcos - Facultad de Ingeniería</p>
        <p>Unidad de Postgrado</p>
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
