<!DOCTYPE html>
<html>

<head>
    <title>Horario del Docente</title>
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
            background-color: #2c3e50;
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
            font-size: 24px;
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

        table,
        th,
        td {
            border: 1px solid #bdc3c7;
        }

        th {
            background-color: #2c3e50;
            color: white;
            font-size: 14px;
            padding: 10px;
            text-align: center;
        }

        td {
            padding: 10px;
            font-size: 12px;
            text-align: center;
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
        <h1>Horario del Docente</h1>
    </header>

    <div class="container">
        <div class="info">
            <p><strong>Nombre:</strong> {{ $docente->nombre }} {{ $docente->apellido }}</p>
            <p><strong>Grado Académico:</strong> {{ $docente->grado_academico }}</p>
            <p><strong>Contrato:</strong> {{ $docente->contrato }}</p>
            <p><strong>Email:</strong> {{ $docente->email }}</p>
        </div>

        <h2>Horarios</h2>
        <table>
            <thead>
                <tr>
                    <th>
                        Programa
                    </th>
                    <th>Curso</th>
                    <th>Ciclo</th>
                    <th>Seccion</th>
                    <th>Día</th>
                    <th>Hora Inicio</th>
                    <th>Hora Fin</th>
                    <th>Aula</th>
                    <th>Modalidad</th>

                </tr>
            </thead>
            <tbody>
                @foreach ($docente->horarios as $horario)
                    <tr>
                        <td>
                            {{ $horario->curso->programa->codigo }}
                        </td>
                        <td>{{ $horario->curso->nombre }}</td>
                        <td>
                            {{ $horario->curso->ciclo }}
                        </td>
                        <td>
                            {{ $horario->curso->seccion }}
                        </td>
                        <td>{{ $horario->dia }}</td>
                        <td>{{ $horario->hora_inicio }}</td>
                        <td>{{ $horario->hora_fin }}</td>



                        <td>{{ $horario->aula->nombre ?? 'No asignada' }}</td>
                        <td>{{ $horario->modalidad }}</td>

                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <footer>
        <p>Generado el {{ date('d/m/Y') }} a las {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }} | Sistema
            de Gestión de Horarios</p>
    </footer>

</body>

</html>
