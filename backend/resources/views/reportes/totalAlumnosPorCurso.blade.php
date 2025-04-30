<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Reporte - Total de Alumnos por Curso</title>
    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            margin: 20px;
        }

        h2 {
            text-align: center;
            margin-bottom: 20px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }

        th, td {
            border: 1px solid #000;
            padding: 5px;
            text-align: left;
        }

        th {
            background-color: #d3d3d3;
        }

        .footer {
            margin-top: 30px;
            text-align: right;
            font-size: 10px;
        }

        .small-text {
            font-size: 10px;
        }
    </style>
</head>
<body>
    <h2>Reporte: Total de Alumnos por Curso</h2>

    <table>
        <thead>
            <tr>
                <th>#</th>
                <th>Código</th>
                <th>Asignatura</th>
                <th>Total de Alumnos</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($totalPorCurso as $index => $curso)
                <tr>
                    <td>{{ $index + 1 }}</td>
                    <td>{{ trim($curso->cod_asignatura) }}</td>
                    <td>{{ $curso->des_asignatura }}</td>
                    <td>{{ $curso->total }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <div class="footer">
        Generado el {{ \Carbon\Carbon::now()->format('d/m/Y H:i') }}
    </div>
</body>
</html>
