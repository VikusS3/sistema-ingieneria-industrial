<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            line-height: 1.4;
        }
        .header {
            text-align: center;
            margin-bottom: 20px;
        }
        .header h2 {
            margin: 0;
            font-size: 20px;
        }
        .section {
            margin-bottom: 15px;
        }
        .section h3 {
            margin-bottom: 5px;
            font-size: 14px;
            border-bottom: 1px solid #000;
        }
        .content {
            padding-left: 10px;
        }
        .evidence {
            margin-top: 10px;
            padding-left: 10px;
        }
        .evidence img {
            max-width: 300px;
            height: auto;
        }
        .footer {
            margin-top: 30px;
            text-align: right;
            font-size: 10px;
        }
    </style>
</head>
<body>

    <div class="header">
        <h2>Reporte de Evidencia</h2>
        <p>Fecha de emisión: {{ $date }}</p>
    </div>

    <div class="section">
        <h3>Datos de la Actividad</h3>
        <div class="content">
            <p><strong>Empleado:</strong> {{ $actividad->nombre_empleado }}</p>
            <p><strong>Descripción:</strong> {{ $actividad->descripcion }}</p>
            <p><strong>Fecha de Actividad:</strong> {{ \Carbon\Carbon::parse($actividad->fecha_actividad)->format('d/m/Y') }}</p>
            <p><strong>Tipo de Actividad:</strong> {{ $actividad->tipo_actividad }}</p>
            <p><strong>Estado:</strong> {{ $actividad->estado }}</p>
            <p><strong>Responsable de Supervisión:</strong> {{ $actividad->responsable_supervision }}</p>
            @if($actividad->observaciones)
                <p><strong>Observaciones:</strong> {{ $actividad->observaciones }}</p>
            @endif
        </div>
    </div>

    <div class="section">
        <h3>Evidencias</h3>
        <div class="evidence">
            @if($actividad->evidencia_pdf)
                <p><strong>PDF Adjunto:</strong> {{ $actividad->evidencia_pdf }}</p>
            @endif

            @if($actividad->evidencia_imagen)
                <p><strong>Imagen:</strong></p>
                <img src="{{ public_path('storage/' . $actividad->evidencia_imagen) }}" alt="Evidencia Imagen">
            @endif

            @if($actividad->evidencia_enlace)
                <p><strong>Enlace:</strong> {{ $actividad->evidencia_enlace }}</p>
            @endif
        </div>
    </div>

    <div class="footer">
        <p>Reporte generado automáticamente.</p>
    </div>

</body>
</html>
