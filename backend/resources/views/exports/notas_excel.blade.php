<table>
    <thead>
        <tr>
            <th colspan="9" style="text-align:center; font-weight: bold;">
                Notas del curso: {{ $curso }} - Ciclo: {{ $ciclo }} - Sección: {{ $seccion }}
            </th>
        </tr>
        <tr>
            <th>Código</th>
            <th>Apellido Paterno</th>
            <th>Apellido Materno</th>
            <th>Nombre</th>
            <th>Nota 1</th>
            <th>Nota 2</th>
            <th>Nota 3</th>
            <th>Promedio</th>
            <th>Promedio en letras</th>
        </tr>
    </thead>
    <tbody>
        @foreach($alumnos as $alumno)
            <tr>
                <td>{{ $alumno['cod_alumno'] }}</td>
                <td>{{ $alumno['ape_paterno'] }}</td>
                <td>{{ $alumno['ape_materno'] }}</td>
                <td>{{ $alumno['nom_alumno'] }}</td>
                <td>{{ $alumno['nota1'] ?? '-' }}</td>
                <td>{{ $alumno['nota2'] ?? '-' }}</td>
                <td>{{ $alumno['nota3'] ?? '-' }}</td>
                <td>{{ $alumno['promedio'] ?? '-' }}</td>
                <td>{{ $alumno['promedio_letras'] ?? '-' }}</td>
            </tr>
        @endforeach
    </tbody>
</table>
