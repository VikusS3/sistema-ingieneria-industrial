<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            line-height: 1.5;
        }
        .header {
            text-align: center;
            margin-bottom: 20px;
        }
        .header h2 {
            margin: 0;
            font-size: 22px;
            text-transform: uppercase;
            border-bottom: 2px solid #000;
            padding-bottom: 5px;
        }
        .section {
            margin-bottom: 10px;
            border: 1px solid #000;
            padding: 8px;
        }
        .section h3 {
            background: #f0f0f0;
            padding: 4px;
            font-size: 14px;
            margin: 0 0 5px 0;
            border-bottom: 1px solid #000;
        }
        .row {
            display: block;
            margin-bottom: 4px;
        }
        .label {
            display: inline-block;
            width: 180px;
            font-weight: bold;
        }
        .footer {
            margin-top: 20px;
            text-align: right;
            font-size: 10px;
            color: #555;
        }
    </style>
</head>
<body>

    <div class="header">
        <h2>Ficha Técnica de Actividad</h2>
        <p>Fecha de emisión: {{ $date }}</p>
    </div>

    <div class="section">
        <h3>Datos Generales</h3>
        <div class="row"><span class="label">Empleado:</span> {{ $actividad->nombre_empleado }}</div>
        <div class="row"><span class="label">Fecha de Actividad:</span> {{ \Carbon\Carbon::parse($actividad->fecha_actividad)->format('d/m/Y') }}</div>
        <div class="row"><span class="label">Tipo de Actividad:</span> {{ $actividad->tipo_actividad }}</div>
        <div class="row"><span class="label">Estado:</span> {{ ucfirst($actividad->estado) }}</div>
        <div class="row"><span class="label">Responsable de Supervisión:</span> {{ $actividad->responsable_supervision }}</div>
    </div>

    <div class="section">
        <h3>Descripción</h3>
        <div class="row">{{ $actividad->descripcion }}</div>
    </div>

    <div class="section">
        <h3>Evidencias</h3>
        <div class="row">
            <span class="label">PDF:</span>
            @if($actividad->evidencia_pdf)
                Hay evidencia en PDF
            @else
                No se adjuntó evidencia en PDF
            @endif
        </div>
        <div class="row">
            <span class="label">Imagen:</span>
            @if($actividad->evidencia_imagen)
                Hay evidencia en Imagen
            @else
                No se adjuntó evidencia en Imagen
            @endif
        </div>
        <div class="row">
            <span class="label">Enlace:</span>
            @if($actividad->evidencia_enlace)
                {{ $actividad->evidencia_enlace }}
            @else
                No se proporcionó enlace
            @endif
        </div>
    </div>

    @if($actividad->observaciones)
    <div class="section">
        <h3>Observaciones</h3>
        <div class="row">{{ $actividad->observaciones }}</div>
    </div>
    @endif

    <div class="footer">
        <p>Generado automáticamente - {{ now()->format('d/m/Y H:i') }} - Hora de Generación:
            {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</p>
    </div>

</body>
</html>
