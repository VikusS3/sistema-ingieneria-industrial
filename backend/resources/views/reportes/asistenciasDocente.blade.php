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
        }

        h1 {
            margin: 0;
            font-size: 24px;
            color: #333;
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
            max-height: 150px;
            overflow-y: auto;
            padding: 10px;
            background-color: #f9f9f9;
            border: 1px solid #ddd;
            border-radius: 5px;
        }

        .registro-item {
            margin-bottom: 10px;
            font-size: 11px;
        }

        .registro-item strong {
            font-weight: bold;
        }

        .no-registros {
            font-size: 12px;
            color: #777;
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
                <th>Registros</th>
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
                    <td>
                        @if (!empty($asistencia['registros']))
                            <div class="registro-container">
                                @foreach ($asistencia['registros'] as $registro)
                                    <div class="registro-item">
                                        <strong>Fecha:</strong>
                                        {{ \Carbon\Carbon::parse($registro['fecha_registro'])->format('d/m/Y H:i') }}<br>
                                        <strong>Día:</strong> {{ ucfirst($registro['dia_semana']) }}<br>
                                        <strong>Hora Entrada:</strong> {{ $registro['hora_entrada'] ?? 'N/A' }}<br>
                                        <strong>Hora Salida:</strong> {{ $registro['hora_salida'] ?? 'N/A' }}<br>
                                        <strong>Estado:</strong> {{ ucfirst($registro['estado']) }}
                                    </div>
                                @endforeach
                            </div>
                        @else
                            <p class="no-registros">No hay registros</p>
                        @endif
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="8">No se encontraron asistencias para este docente.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
    <div class="asistencias-container">
        @forelse ($asistencias as $asistencia)
            <div class="asistencia-item">
                <h2>{{ $asistencia['curso'] }}</h2>
                <p><strong>Aula:</strong> {{ $asistencia['aula'] }}</p>
                <p><strong>Día:</strong> {{ ucfirst($asistencia['dia']) }}</p>
                <p><strong>Hora Inicio:</strong> {{ $asistencia['hora_inicio'] }}</p>
                <p><strong>Hora Fin:</strong> {{ $asistencia['hora_fin'] }}</p>
                <p><strong>Modalidad:</strong> {{ ucfirst($asistencia['modalidad']) }}</p>
                <p><strong>Estado Asistencia:</strong>
                    @if ($asistencia['asistio'] === 'Sí')
                        <span class="text-success">Asistió</span>
                    @else
                        <span class="text-danger">No Asistió</span>
                    @endif
                </p>
                <div class="registros">
                    @if (!empty($asistencia['registros']))
                        @foreach ($asistencia['registros'] as $registro)
                            <div class="registro-item">
                                <p><strong>Fecha:</strong>
                                    {{ \Carbon\Carbon::parse($registro['fecha_registro'])->format('d/m/Y H:i') }}</p>
                                <p><strong>Día:</strong> {{ ucfirst($registro['dia_semana']) }}</p>
                                <p><strong>Hora Entrada:</strong> {{ $registro['hora_entrada'] ?? 'N/A' }}</p>
                                <p><strong>Hora Salida:</strong> {{ $registro['hora_salida'] ?? 'N/A' }}</p>
                                <p><strong>Estado:</strong> {{ ucfirst($registro['estado']) }}</p>
                            </div>
                        @endforeach
                    @else
                        <p class="no-registros">No hay registros</p>
                    @endif
                </div>
            </div>
        @empty
            <p>No se encontraron asistencias para este docente.</p>
        @endforelse
    </div>

    <footer>
        <p>Reporte generado automáticamente por el sistema.</p>
    </footer>
</body>

</html>
