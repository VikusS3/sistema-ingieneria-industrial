<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte General de Encuestas</title>
    <style>
        body {
            font-family: "Lucida Sans Unicode", "Lucida Grande", sans-serif;
            font-size: 12px;
            color: #333;
        }

        .page {
            page-break-after: always;
            padding: 20px;
        }

        .header {
            text-align: center;
        }

        .logo {
            width: 60px;
            float: left;
        }

        h2,
        h3 {
            margin: 4px 0;
            text-align: center;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }

        th,
        td {
            border: 1px solid #ccc;
            padding: 5px;
        }

        .label {
            font-weight: bold;
            text-align: right;
            padding-right: 10px;
        }

        .value {
            font-weight: bold;
        }

        .footer {
            margin-top: 30px;
            font-size: 11px;
            text-align: center;
            border-top: 1px solid #ccc;
            padding-top: 10px;
        }
    </style>
</head>

<body>
    @foreach ($reporte as $item)
        <div class="page">
            <div class="header">
                <img src="{{ public_path('images/logoReporteUPG.jpg') }}" alt="Logo Universidad" class="logo">
                <h2><span style="color: red;">INFORME GENERAL</span> DE ENCUESTA</h2>
                <h3>SEMESTRE ACADÉMICO {{ $semestre }}</h3>
            </div>

            <table>
                <tr>
                    <th colspan="2">INFORMACIÓN DEL CURSO</th>
                </tr>
                <tr>
                    <td class="label">Programa:</td>
                    <td class="value">{{ $item['programa'] }}</td>
                </tr>
                <tr>
                    <td class="label">Curso:</td>
                    <td class="value">{{ $item['curso'] }}</td>
                </tr>
                <tr>
                    <td class="label">Docente:</td>
                    <td class="value">{{ $item['docente'] }}</td>
                </tr>
                <tr>
                    <td class="label">Ciclo:</td>
                    <td class="value">{{ $item['ciclo'] }}</td>
                </tr>
                <tr>
                    <td class="label">Sección:</td>
                    <td class="value">{{ $item['seccion'] ?? 1 }}</td>
                </tr>
            </table>

            <table>
                <tr>
                    <th colspan="2">INFORMACIÓN DE RESPUESTAS</th>
                </tr>
                <tr>
                    <td class="label">Total de matriculados:</td>
                    <td class="value">{{ $item['matriculados'] }}</td>
                </tr>
                <tr>
                    <td class="label">Total de respuestas:</td>
                    <td class="value">{{ $item['respuestas'] }}</td>
                </tr>
                <tr>
                    <td class="label">Porcentaje respondidas:</td>
                    <td class="value">{{ $item['porcentaje_respondidas'] }}</td>
                </tr>
                <tr>
                    <td class="label">Porcentaje faltantes:</td>
                    <td class="value">{{ $item['porcentaje_faltantes'] }}</td>
                </tr>
            </table>

            <div class="footer">
                Reporte generado automáticamente - Fecha:
                {{ \Carbon\Carbon::now('America/Lima')->format('d/m/Y H:i:s') }}
            </div>
        </div>
    @endforeach
</body>

</html>
