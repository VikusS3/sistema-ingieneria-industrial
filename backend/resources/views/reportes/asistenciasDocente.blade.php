<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            line-height: 1.5;
            color: #333;
            background-color: #f4f4f4;
        }

        header {
            text-align: center;
            margin-bottom: 20px;
            background-color: #007bff;
            color: #fff;
            padding: 15px;
            border-radius: 8px;
        }

        h1 {
            margin: 0;
            font-size: 24px;
        }

        p {
            margin: 5px 0;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
            background-color: #fff;
        }

        table th,
        table td {
            border: 1px solid #ccc;
            padding: 10px;
            text-align: center;
            font-size: 12px;
        }

        table th {
            background-color: #e9ecef;
            font-weight: bold;
        }

        footer {
            text-align: center;
            font-size: 0.9em;
            color: #777;
            padding-top: 20px;
        }

        .text-success {
            color: green;
        }

        .text-danger {
            color: red;
        }

        .registro-container {
            margin-top: 20px;
            padding: 15px;
            background-color: #f9f9f9;
            border: 1px solid #ddd;
            border-radius: 8px;
        }

        .registro-item {
            margin-bottom: 10px;
            font-size: 12px;
        }

        .registro-item strong {
            font-weight: bold;
        }

        .no-registros {
            font-size: 12px;
            color: #777;
            text-align: center;
        }

        .registro-title {
            margin-bottom: 10px;
            font-size: 16px;
            font-weight: bold;
            color: #333;
        }
    </style>
</head>

<body>
    <header>
        <h1>{{ $title }}</h1>
        <p><strong>Docente:</strong> {{ $docente['nombre'] }} {{ $docente['apellido'] }}</p>
        <p><strong>Grado Académico:</strong> {{ ucfirst($docente['grado_academico']) }}</p>
        <p><strong>Fecha de Reporte:</strong> {{ $date }}</p>
    </header>

    <table>
        <thead>
            <tr>
                <th>Curso</th>
                <th>Aula</th>
                <th>Día</th>
                <th>Hora Inicio</th>
                <th>Hora Fin</th>
                <th>Modalidad</th>
                <th>Estado Asistencia</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($asistencias as $asistencia)
                <tr>
                    <td>{{ $asistencia['curso'] }}</td>
                    <td>{{ $asistencia['aula'] }}</td>
                    <td>{{ ucfirst($asistencia['dia']) }}</td>
                    <td>{{ $asistencia['hora_inicio'] }}</td>
                    <td>{{ $asistencia['hora_fin'] }}</td>
                    <td>{{ ucfirst($asistencia['modalidad']) }}</td>
                    <td>
                        @if ($asistencia['asistio'] === 'Sí')
                            <span class="text-success">Asistió</span>
                        @else
                            <span class="text-danger">No Asistió</span>
                        @endif
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="7">No se encontraron asistencias para este docente.</td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <div class="registro-container">
        <div class="registro-title">Registros de Marcados de Hora</div>
        @forelse ($asistencias as $asistencia)
            <div class="registro-item">
                <strong>Curso:</strong> {{ $asistencia['curso'] }}<br>
                @if (!empty($asistencia['registros']))
                    @foreach ($asistencia['registros'] as $registro)
                        <p>
                            {{-- <strong>Fecha:</strong>
                            {{ \Carbon\Carbon::parse($registro['fecha_registro'])->format('d/m/Y H:i') }}<br>
                            <strong>Día:</strong> {{ ucfirst($registro['dia_semana']) }}<br> --}}
                            <strong>Hora Entrada:</strong> {{ $registro['hora_entrada'] ?? 'N/A' }}<br>
                            <strong>Hora Salida:</strong> {{ $registro['hora_salida'] ?? 'N/A' }}<br>
                            {{-- <strong>Estado:</strong> {{ ucfirst($registro['estado']) }} --}}
                        </p>
                    @endforeach
                @else
                    <p class="no-registros">No hay registros</p>
                @endif
            </div>
        @empty
            <p class="no-registros">No se encontraron registros de marcados de hora.</p>
        @endforelse
    </div>

    <footer>
        <p>Reporte generado automáticamente por el sistema.</p>
    </footer>
</body>

</html>
