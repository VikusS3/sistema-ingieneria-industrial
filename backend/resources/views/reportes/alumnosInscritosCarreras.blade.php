<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>{{ $title }}</title>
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

        .title {
            text-align: center;
            margin-bottom: 20px;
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

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
            font-size: 10px;
        }

        table,
        th,
        td {
            border: 1px solid #000;
        }

        th,
        td {
            padding: 6px;
            text-align: center;
        }

        th {
            background-color: #09032e;
            color: #fff;
        }

        tr:nth-child(even) {
            background-color: #f9f9f9;
        }

        .cantidad {
            text-align: left;
            margin-bottom: 20px;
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

        ul {
            list-style: none;
            padding-left: 0;
            text-align: left;
        }
    </style>
</head>

<body>

    @include('reportes.encabezado')
    <div class="container">
        <h2 class="title">{{ $title }} {{ $semestre }}</h2>

        <div class="header-2__info">
            <p><strong>Semestre:</strong> {{ $semestre }}</p>
            <p><strong>Fecha de generación:</strong> {{ $date }}</p>
            <p class="cantidad">Total de alumnos inscritos: {{ $totalAlumnos }}</p>
        </div>

        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Carrera (Agrupada)</th>
                    <th>Cantidad</th>
                    <th>% del Total</th>
                    <th>Variantes encontradas</th>
                </tr>
            </thead>
            <tbody>
                @php $i = 1; @endphp
                @foreach ($conteoCarreras as $carrera => $info)
                    <tr>
                        <td>{{ $i++ }}</td>
                        <td>{{ $carrera }}</td>
                        <td>{{ $info['count'] }}</td>
                        <td>{{ number_format($info['porcentaje'], 2) }}%</td>
                        <td>
                            <ul>
                                @foreach ($info['variantes'] as $variante)
                                    <li>{{ $variante }}</li>
                                @endforeach
                            </ul>
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>

        <div class="footer">
            Generado automáticamente por el sistema de admisión.
        </div>
    </div>

</body>

</html>
