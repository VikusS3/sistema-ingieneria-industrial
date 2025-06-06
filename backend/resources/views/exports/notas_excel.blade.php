<table style="width: 100%; border-collapse: collapse; font-family: 'Times New Roman'; font-size: 14px;">
    <tr>
        <td colspan="5" style="text-align: center; font-weight: bold; font-size: 16px; color: #C00000;">
            REGISTRO
        </td>
    </tr>
    <tr>
        <td colspan="5" style="text-align: center; font-weight: bold; font-size: 16px;">
            ACTA INTERNA DE NOTAS
        </td>
    </tr>
    <tr>
        <td colspan="5" style="height: 10px;"></td>
    </tr>

    <!-- Encabezado institucional -->
    <tr>
        <td colspan="5" style="text-align: center; font-weight: bold;">UNIVERSIDAD NACIONAL MAYOR DE SAN MARCOS</td>
    </tr>
    <tr>
        <td colspan="5" style="text-align: center; font-weight: bold;">Facultad de Ingeniería Industrial</td>
    </tr>
    <tr>
        <td colspan="5" style="text-align: center; font-weight: bold;">UNIDAD DE POSGRADO</td>
    </tr>

    <tr>
        <td colspan="5" style="height: 20px;"></td>
    </tr>

    <!-- Información del curso -->
    <tr>
        <td><strong>Docente:</strong></td>
        <td colspan="4">{{ $docente }}</td>
    </tr>
    <tr>
        <td><strong>Programa:</strong></td>
        <td colspan="4">{{ $programa }}</td>
    </tr>
    <tr>
        <td><strong>Ciclo:</strong></td>
        <td colspan="4">{{ $ciclo }}</td>
    </tr>
    <tr>
        <td><strong>Curso:</strong></td>
        <td colspan="4">{{ $curso }}</td>
    </tr>
    <tr>
        <td><strong>Horario:</strong></td>
        <td colspan="4">{{ $inicio }} - {{ $fin }}</td>
    </tr>
    <tr>
        <td><strong>Inicio:</strong></td>
        <td colspan="4">{{ $inicio }}</td>
    </tr>
    <tr>
        <td><strong>Fin:</strong></td>
        <td colspan="4">{{ $fin }}</td>
    </tr>

    <tr>
        <td colspan="5" style="height: 20px;"></td>
    </tr>

    <!-- Cabecera de notas -->
    <tr style="background-color: #f2f2f2;">
        <th style="border: 1px solid #000;">N°</th>
        <th style="border: 1px solid #000;">APELLIDOS Y NOMBRES</th>
        <th style="border: 1px solid #000;">CALIFICACIONES</th>
        {{-- <th style="border: 1px solid #000;"></th> --}}
        <th style="border: 1px solid #000;">PROMEDIO LETRA</th>
        <th style="border: 1px solid #000;">PROMEDIO NÚMERO</th>
    </tr>

    <!-- Lista de alumnos -->
    @foreach ($alumnos as $index => $alumno)
        <tr>
            <td style="border: 1px solid #000; text-align: center;">{{ $index + 1 }}</td>
            <td style="border: 1px solid #000;">{{ $alumno['nombre_completo'] }}</td>
            <td style="border: 1px solid #000; text-align: center;">
                {{ $alumno['nota1'] ?? '-' }} /
                {{ $alumno['nota2'] ?? '-' }} /
                {{ $alumno['nota3'] ?? '-' }}
            </td>
            {{-- <td style="border: 1px solid #000;"></td> --}}
            <td style="border: 1px solid #000; text-align: center;">{{ $alumno['promedio_letras'] ?? '-' }}</td>
            <td style="border: 1px solid #000; text-align: center;">{{ $alumno['promedio'] ?? '-' }}</td>
        </tr>
    @endforeach

    <tr>
        <td colspan="5" style="height: 20px;"></td>
    </tr>

    <!-- Pie de página -->
    <tr>
        <td colspan="5"><strong>Fórmula empleada para promedio final:</strong> Prom = (Nota1 + Nota2 + Nota3) / 3
        </td>
    </tr>
    <tr>
        <td colspan="5" style="height: 20px;"></td>
    </tr>
    <tr>
        <td><strong>Fecha:</strong></td>
        <td colspan="4">{{ \Carbon\Carbon::now()->format('d/m/Y') }}</td>
    </tr>
    <tr>
        <td colspan="5" style="height: 40px;"></td>
    </tr>
    <tr>
        <td colspan="2">Firma Docente</td>
        <td colspan="3" style="text-align: center;">_________________________<br>Firma Docente</td>
    </tr>
</table>
