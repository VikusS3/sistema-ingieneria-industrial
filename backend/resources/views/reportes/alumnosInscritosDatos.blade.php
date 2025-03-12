<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            font-size: 12px;
            background-color: #f9f9f9;
            color: #333;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
            background-color: #fff;
            border-radius: 5px;
            overflow: hidden;
        }

        table,
        th,
        td {
            border: 1px solid #ddd;
        }

        th,
        td {
            padding: 12px;
            text-align: left;
        }

        th {
            background-color: #4CAF50;
            color: white;
        }

        tr:nth-child(even) {
            background-color: #f2f2f2;
        }

        .title {
            text-align: center;
            margin-bottom: 20px;
            text-transform: uppercase;
        }

        .date {
            text-align: right;
            margin-bottom: 20px;
        }

        .cantidad {
            text-align: left;
            margin-bottom: 20px;
            font-size: 14px;
            font-weight: bold;
        }
    </style>
</head>

<body>

    @include('reportes.encabezado')
    <div class="title">
        <h2>{{ $title }}</h2>
    </div>
    <div class="date">
        <p>Fecha: {{ $date }}</p>
    </div>
    <div class="cantidad">
        <p>Total de alumnos inscritos: {{ $cantidad }}</p>
    </div>
    <table>
        <thead>
            <tr>
                <th>Programa</th>
                <th>Nombres</th>
                <th>Apellido Paterno</th>
                <th>Apellido Materno</th>
                <th>Bachiller</th>
                <th>Universidad Bachiller</th>
                <th>Cargo Actual</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($alumnos as $alumno)
                <tr>
                    <td>{{ $alumno->programa }}</td>
                    <td>{{ $alumno->nombres }}</td>
                    <td>{{ $alumno->apellido_paterno }}</td>
                    <td>{{ $alumno->apellido_materno }}</td>
                    <td>{{ $alumno->bachiller }}</td>
                    <td>{{ $alumno->universidad_bachiller }}</td>
                    <td>{{ $alumno->cargo_actual }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</body>

</html>
