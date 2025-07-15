<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: "Lucida Sans Unicode", "Lucida Grande", sans-serif;
            font-size: 12px;
            color: #333;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
            font-size: 11px;
        }

        th,
        td {
            border: 1px solid #ccc;
            padding: 4px 6px;
            text-align: center;
        }

        th {
            background-color: #f2f2f2;
            font-weight: bold;
        }

        .section-header {
            background-color: #dcdcdc;
            font-weight: bold;
            text-align: left;
            padding: 6px;
            border: 1px solid #999;
            font-size: 12px;
        }

        .no-data {
            font-style: italic;
            color: #666;
            text-align: center;
        }

        h2,
        h3 {
            margin: 4px 0;
            text-align: center;
        }

        .footer {
            text-align: center;
            font-size: 11px;
            margin-top: 30px;
            padding-top: 15px;
            border-top: 1px solid #999;
        }

        .spacer {
            height: 15px;
        }

        .logo {
            width: 60px;
            height: auto;
            float: left;
        }
    </style>
</head>

<body>
    <table>
        <tr>
            <td colspan="6">
                <img src="{{ public_path('images/logoReporteUPG.jpg') }}" alt="Logo Universidad" class="logo">
                <h2><span style="color: red;">INFORME RESULTADOS</span> DE ENCUESTA UNIDAD DE POSGRADO</h2>
            </td>
        </tr>
        <tr>
            <td colspan="6">
                <h3>RESULTADOS - ENCUESTA DE SATISFACCION - SEMESTRE ACADÉMICO {{ $semestre ?? '202X-X' }}</h3>
            </td>
        </tr>

        {{-- Cabecera de preguntas --}}
        <tr>
            <th colspan="2">Pregunta</th>
            <th>Máximo</th>
            <th>Obtenido</th>
            <th>Porcentaje</th>
            <th>Calificación Vigesimal</th>
        </tr>

        {{-- Detalle de evaluación --}}
        @if (isset($estadisticas['estadisticas_evaluacion']) && count($estadisticas['estadisticas_evaluacion']) > 0)
            @foreach ($estadisticas['estadisticas_evaluacion'] as $estadistica)
                <tr>
                    <td colspan="2" style="text-align: left;">{{ $estadistica['pregunta'] ?? 'N/A' }}</td>
                    <td>{{ $estadistica['maximo'] ?? 'N/A' }}</td>
                    <td>{{ $estadistica['obtenido'] ?? 'N/A' }}</td>
                    <td>{{ $estadistica['porcentaje'] ?? 'N/A' }}</td>
                    <td>{{ $estadistica['calificacion_vigesimal'] ?? 'N/A' }}</td>
                </tr>
            @endforeach
        @else
            <tr>
                <td colspan="6" class="no-data"><strong>No hay datos disponibles para la evaluación.</strong></td>
            </tr>
        @endif

        {{-- Resultados finales formateados como filas comunes --}}
        @isset($estadisticas['resultado_final_evaluacion'])
            <tr style="font-weight: bold; background-color: #f9f9f9;">
                <td colspan="2">Porcentaje General</td>
                <td colspan="1">
                    {{ $estadisticas['resultado_final_evaluacion']['total_maximos'] ?? 'N/A' }}
                </td>
                <td colspan="1">
                    {{ $estadisticas['resultado_final_evaluacion']['total_obtenidos'] ?? 'N/A' }}
                </td>
                <td colspan="1">
                    {{ $estadisticas['resultado_final_evaluacion']['porcentaje_general'] ?? 'N/A' }}
                </td>
                <td colspan="1" style="font-weight: bold; background-color: #edfa32; color: #030108; ">
                    {{ $estadisticas['resultado_final_evaluacion']['calificacion_vigesimal_general'] ?? 'N/A' }}
                </td>
            </tr>
        @endisset
    </table>

    <div class="spacer"></div>

    <div class="footer">
        <p>Reporte generado automáticamente por el sistema.</p>
        <p>
            Fecha de Reporte: {{ $date }} -
            Hora de Generación: {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}
        </p>
    </div>
</body>

</html>
