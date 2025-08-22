<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte de Alumnos Egresados</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            padding: 0;
            font-size: 11px;
            color: #333;
        }

        .container {
            width: 100%;
        }

        .report-title {
            font-size: 14px;
            color: #000;
            text-align: center;
            margin-bottom: 10px;
            text-transform: uppercase;
        }

        .header-2__info p {
            margin: 5px 0;
            font-size: 10px;
            text-align: center;
        }

        .inline {
            display: inline-block;
            margin-right: 20px;
        }

        .table-container {
            width: 100%;
            margin-top: 16px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 10px;
            margin-bottom: 20px;
        }

        table,
        th,
        td {
            border: 1px solid #000;
        }

        thead {
            background-color: #0b3a86;
            color: #fff;
        }

        th,
        td {
            padding: 6px;
            text-align: center;
        }

        tr:nth-child(even) {
            background-color: #f2f2f2;
        }

        .record-count {
            text-align: left;
            margin-top: 10px;
            font-size: 11px;
            font-weight: bold;
        }

        .footer {
            text-align: center;
            font-size: 9px;
            border-top: 1px solid #000;
            padding-top: 10px;
            margin-top: 30px;
        }

        span {
            font-weight: bold;
        }
    </style>
</head>

<body>

    @include('reportes.encabezado')



    <div class="container">
        <div class="report-title">Reporte de Alumnos Egresados Maestría <span> {{ $cod_maestria }} </span> Semestre
            <span>{{ substr($cod_sem_ult_mat, 0, 4) }}-{{ substr($cod_sem_ult_mat, -1) }}</span>
        </div>

        <div class="header-2__info">
            <p>
                <span class="inline">Fecha de Reporte: {{ \Carbon\Carbon::now('America/Lima')->format('d/m/Y') }}</span>
                <span class="inline">Hora de Generación:
                    {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</span>
            </p>
        </div>

        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Código Alumno</th>
                        <th>A. Paterno</th>
                        <th>A. Materno</th>
                        <th>Nombres</th>
                        <th>Año Ingreso</th>
                        <th>Semestre Últ. Matrícula</th>
                        <th>Promedio Ponderado</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($alumnos as $alumno)
                        <tr>
                            <td>{{ $alumno->cod_alumno }}</td>
                            <td>{{ $alumno->ape_paterno }}</td>
                            <td>{{ $alumno->ape_materno }}</td>
                            <td>{{ $alumno->nom_alumno }}</td>
                            <td>{{ $alumno->anio_ingreso }}</td>
                            @php
                                $semestres = explode(',', $alumno->cod_sem_ult_mat);
                                $semestres = array_map(function ($semestre) {
                                    return substr($semestre, 0, 4) . '-' . substr($semestre, 4);
                                }, $semestres);
                                $codSem = implode(', ', $semestres);
                            @endphp
                            <td>{{ $codSem }}</td>
                            <td>{{ $alumno->ppd_hist }}</td>

                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>

        <div class="record-count">
            <p><strong>Total de Egresados:</strong>
                {{ isset($cantidad) ? $cantidad : (isset($alumnos) ? $alumnos->count() : 0) }}</p>
        </div>

        <div class="footer">
            <p><strong>Universidad Nacional Mayor de San Marcos - Facultad de Ingeniería Industrial</strong></p>
            <p>Unidad de Postgrado</p>
            <p>Fecha de generación: {{ \Carbon\Carbon::now('America/Lima')->format('d/m/Y') }} -
                {{ \Carbon\Carbon::now('America/Lima')->format('H:i:s') }}</p>
            <p><em>Reporte generado automáticamente por el sistema</em></p>
        </div>
    </div>

</body>

</html>
