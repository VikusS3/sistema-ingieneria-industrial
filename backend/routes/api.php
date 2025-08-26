<?php

use App\Http\Controllers\ActividadesController;
use App\Http\Controllers\AlumnoExcelController;
use App\Http\Controllers\AlumnosInscritosController;
use App\Http\Controllers\AlumnosMatController;
use App\Http\Controllers\AlumnosMatriculadosController;
use App\Http\Controllers\AsistenciaController;
use App\Http\Controllers\AulaController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BackupController;
use App\Http\Controllers\CursoController;
use App\Http\Controllers\DelegadoController;
use App\Http\Controllers\DocenteController;
use App\Http\Controllers\DocenteReporteController;
use App\Http\Controllers\EncuestaController;
use App\Http\Controllers\EncuestaCursoController;
use App\Http\Controllers\EstadisticasEncuestaController;
use App\Http\Controllers\EvaluacionesReporteController;
use App\Http\Controllers\EventoController;
use App\Http\Controllers\FormularioController;
use App\Http\Controllers\HorarioController;
use App\Http\Controllers\MesaDeAyudaController;
use App\Http\Controllers\NotasController;
use App\Http\Controllers\PreguntaController;
use App\Http\Controllers\ProgramaController;
use App\Http\Controllers\RegistroHorarioController;
use App\Http\Controllers\ReporteController;
use App\Http\Controllers\RespuestaController;
use App\Http\Controllers\RespuestaDetalleController;
use App\Http\Controllers\SeguimientoDocenteController;
use App\Http\Controllers\SemestreController;
use App\Http\Controllers\SilabusController;
use App\Http\Controllers\SustentacionController;
use App\Http\Controllers\SustentacionesReporteController;
use App\Http\Controllers\TestController;
use App\Http\Controllers\UsuarioController;
use App\Http\Controllers\VacantesController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\FacultadesController;
use App\Http\Controllers\FusionController;
use App\Http\Controllers\ReporteAlumnosCursosController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

//rutas protegidas
Route::middleware('auth:sanctum')->group(function () {
    $resources = [
        'actividades' => ActividadesController::class,
        'alumnos-inscritos' => AlumnosInscritosController::class,
        'aulas' => AulaController::class,
        'cursos' => CursoController::class,
        'delegados' => DelegadoController::class,
        'docentes' => DocenteController::class,
        'eventos' => EventoController::class,
        'formularios' => FormularioController::class,
        'horarios' => HorarioController::class,
        'mesa-de-ayuda' => MesaDeAyudaController::class,
        'preguntas' => PreguntaController::class,
        'registro-horarios' => RegistroHorarioController::class,
        'respuestas' => RespuestaController::class,
        'respuestaDetalles' => RespuestaDetalleController::class,
        'semestres' => SemestreController::class,
        'silabus' => SilabusController::class,
        'sustentaciones' => SustentacionController::class,
        'usuarios' => UsuarioController::class,
        'vacantes' => VacantesController::class,
        'programas' => ProgramaController::class,
        'seguimiento-docente' => SeguimientoDocenteController::class,
        'alumnos-matriculados' => AlumnosMatriculadosController::class,
        'alumnos-mat' => AlumnosMatController::class,
        'facultades' => FacultadesController::class,
    ];

    foreach ($resources as $uri => $controller) {
        Route::apiResource($uri, $controller);
    }

    Route::prefix('notas')->group(function () {
        Route::get('/{id_horario}', [NotasController::class, 'index']); // listar por curso
        Route::post('/', [NotasController::class, 'store']);
        Route::put('/{id}', [NotasController::class, 'update']);
        Route::post('/lote', [NotasController::class, 'guardarLote']);
        Route::get('/detalle/{id}', [NotasController::class, 'show']); // opcional
        Route::delete('/{id}', [NotasController::class, 'destroy']); // opcional
    });

    Route::prefix('asistencias')->group(function () {
        Route::get('/horario/{id_horario}/alumnos', [AsistenciaController::class, 'getAlumnosAndAsistenciasByHorario']);
        Route::post('/', [AsistenciaController::class, 'guardarAsistencias']);
        Route::put('/horario/{id_horario}', [AsistenciaController::class, 'guardarAsistencias']);
        Route::get('reporte/horario/{id_horario}/asistencia-con-nombres', [AsistenciaController::class, 'asistenciaConNombres']);
        Route::get('reporte/horario/{id_horario}/asistencia-con-nombres/{semana}', [AsistenciaController::class, 'asistenciaPorSemanaConNombres']);
    });

    $cursoRoutes = [
        '/exportar-cursos' => 'export',
    ];

    foreach ($cursoRoutes as $uri => $method) {
        Route::get($uri, [CursoController::class, $method]);
    }


    //Rutas de Backup
    Route::post('backup/generate', [BackupController::class, 'generate']);
    Route::get('backup/list', [BackupController::class, 'list']);
    Route::get('/backup/download/{filename}', [BackupController::class, 'download'])->name('api.backup.download');

    $AlumnosMatriculadosRoutes = [
        'alumnos-mat-ciclos' => [AlumnosMatController::class, 'obtenerTodosLosCiclos'],
        'alumnos-mat-secciones' => [AlumnosMatController::class, 'obtenerTodasLasSecciones'],
        'alumnos-mat-maestrias' => [AlumnosMatController::class, 'obtenerTodosLosMaestrias'],
        'alumnos-mat-semestres' => [AlumnosMatController::class, 'obtenerTodosLosSemestres'],
        'alumnos-mat-asignaturas-filtradas' => [AlumnosMatController::class, 'obtenerAsignaturasPorMaestriaYCiclo'],
        'alumnos-mat-alumnos-por-curso' => [AlumnosMatController::class, 'obtenerAlumnosDeCurso'],
        'alumnos-mat-asignaturas' => [AlumnosMatController::class, 'obtenerTodasAsignaturas'],
        'alumnos-mat-nombre-completo' => [AlumnosMatController::class, 'obtenerAlumnosNombreCompleto'],
        'alumnos-cursos-pdf' => [AlumnosMatController::class, 'obtenerCursosAlumnoPdf'],
        'alumnos-mat-alumnos-por-programa-y-ciclo-pdf' => [AlumnosMatController::class, 'obtenerAlumnosPorProgramaCicloPdf'],
        'alumnos-mat-alumnos-por-programa-y-cursos-pdf' => [AlumnosMatController::class, 'obtenerAlumnosPorProgramaySusCursosPdf'],
        'alumnos-mat-total-alumnos-por-especialidad-pdf' => [AlumnosMatController::class, 'totalAlumnosMatPorEspecialidadPdf'],
        'alumnos-mat-distribucion-creditos' => [AlumnosMatController::class, 'distribucionCreditos'],
        'alumnos-mat-cantidad-alumnos-por-plan' => [AlumnosMatController::class, 'cantidadDeAlumnosPorCodigoDePlan'],
        'alumnos-mat-json' => [AlumnosMatController::class, 'alumnosMatJson'],

    ];

    foreach ($AlumnosMatriculadosRoutes as $uri => $action) {
        Route::get($uri, $action);
    }

    Route::post('importar/alumnos-egresados', [AlumnoExcelController::class, 'importar']);
    Route::get('alumnos-egresados', [AlumnoExcelController::class, 'index']);
    Route::delete('alumnos-egresados/{cod_maestria}/{cod_sem_ult_mat}', [AlumnoExcelController::class, 'deleteAlumnos']);
    Route::get('reporte/alumnos-egresados/{cod_maestria}/{cod_sem_ult_mat}', [ReporteController::class, 'reporteAlumnosEgresadosProgramaSemestre']);
    Route::get('estadisticas/alumnos-egresados-semestre', [AlumnoExcelController::class, 'getTotalEgresadosPorSemestre']);
    Route::get('estadisticas/alumnos-egresados-maestria', [AlumnoExcelController::class, 'getTotalEgresadosPorMaestria']);
    Route::get('estadisticas/alumnos-egresados-anio-ingreso', [AlumnoExcelController::class, 'getTotalEgresadosPorAnioIngreso']);

    Route::get('docente/activos-list', [DocenteController::class, 'showDocentesActivos']);
    Route::get('curso/all-cursos', [CursoController::class, 'showAll']);
    Route::put('silabus/{id}/pdf', [SilabusController::class, 'updatePdf']);
    Route::put('actividades/{id}/pdf', [ActividadesController::class, 'updatePdf']);
    Route::put('actividades/{id}/imagen', [ActividadesController::class, 'updateImagen']);
    Route::get('delegado/activos-list', [DelegadoController::class, 'showDelegadosActivos']);

    $reportRoutes = [
        'reporte/silabus-pdf' => 'obtenerReporteSilabusEntregadosPdf',
        'reporte/silabus-no-entregados' => 'obtenerSilabusNoEntregados',
        'reporte/silabus' => 'obtenerReporteSilabus',
        'reporte/silabus-programa/{codigoPrograma}' => 'obtenerSilabusEntregadosPorPrograma',
        'reporte/delegados-pdf' => 'obtenerReporteDelegadosActivosPdf',
        'reporte/delegados-semestre/{semestre}' => 'obtenerReporteDelegadosPorSemestre',
        'reporte-cursos/{codigoPrograma}' => 'obtenerReporteCursosPdf',
        'reporte/cursos' => 'obtenerReporteCursos',
        'reporte/eventos-pdf' => 'obtenerReporteEventosPdf',
        'reporte-eventos/{mes}/{año}' => 'obtenerEventosPorMesyAño',
        'reporte-mesa/mesa-de-ayuda-solicitudes-abiertas' => 'getSolicitudesMesaDeAyudaAbiertasPdf',
        'reporte-mesa/mesa-de-ayuda-solicitudes-cerradas' => 'getSolicitudesMesaDeAyudaCerradasPdf',
        'reporte-mesa/{mes}/{año}' => 'getSolicitudesMesaDeAyudaMesyAñoPdf',
        'reporte-mesa-ft/ficha-tecnica/{id}' => 'getSolicitudFichaTecnicaPdf',
        'reporte/alumnos-inscritos-pdf' => 'obtenerAlumnosInscritosPdf',
        'reporte/alumnos-inscritos-carreras-pdf/{semestre}' => 'obtenerAlumnosInscritosCarrerasPdf',
        'reporte/alumnos-inscritos/{semestre}' => 'obtenerAlumnosInscritosPdfPorSemestre',
        'reporte/alumnos-programa-inscritos-semestre-pdf/{semestre}' => 'obtenerAlumnosInscritosPorProgramaSemestrePdf',
        'reporte/alumnos-inscritos-data-semestre/{semestre}' => 'obtenerDatosAlumnosInscritosPdf',
        'reporte/evidencia-actividad/{id}' => 'mostrarEvidenciaPdf',
        'reporte/seguimiento-docente/{id}' => 'reporteCumplimientoPorSeguimiento',
        'reporte/seguimiento-docente-general' => 'reporteCumplimientoGeneral',
        'reporte/seguimiento-docente-por-programa/{id}' => 'reporteCumplimientoGeneralPrograma',
    ];

    foreach ($reportRoutes as $uri => $method) {
        Route::get($uri, [ReporteController::class, $method]);
    }

    //Rutas para los reportes de docentes
    $reporteDocenteRoutes = [
        'reporte/docentes-pdf' => 'obtenerReporteDocentesPdf',
        'reporte/docentes' => 'obtenerReporteDocentes',
        'reporte/docentes-activos' => 'obtenerDocentesActivos',
        'reporte/docentes-inactivos' => 'obtenerDocentesInactivos',
        'reporte/docentes-grado/{grado}' => 'obtenerDocentesPorGrado',
        'reporte/docentes-contrato/{contrato}' => 'obtenerDocentesPorContratoPdf',
        'reporte-horario/{id_docente}' => 'obtenerHorarioPorDocentePdf',
        'reporte/asistencia-docente/{id_docente}' => 'obtenerAsistenciasPorDocentePdf',
    ];

    foreach ($reporteDocenteRoutes as $uri => $method) {
        Route::get($uri, [DocenteReporteController::class, $method]);
    }

    $reporteSustentacionRoutes = [
        'reporte/sustentaciones-pdf' => 'obtenerReporteSustentacionesPdf',
        'reporte/sustentaciones' => 'obtenerReporteSustentaciones',
        'reporte/sustentaciones-pendientes' => 'obtenerSustentacionesPendientesPdf',
        'reporte/sustentaciones-finalizadas' => 'obtenerSustentacionesFinalizadasPdf',
    ];

    foreach ($reporteSustentacionRoutes as $uri => $method) {
        Route::get($uri, [SustentacionesReporteController::class, $method]);
    }

    $reporteEvaluacionRoutes = [
        'reporte/evaluacion-docente/{formularioId}' => 'obtenerEvaluacionDocentePdf',
        'reporte/evaluacion-mesa/{formularioId}' => 'obtenerEvaluacionMesaPdf',
    ];

    foreach ($reporteEvaluacionRoutes as $uri => $method) {
        Route::get($uri, [EvaluacionesReporteController::class, $method]);
    }

    $estadisticaRoutes = [
        'estadistica/sustentaciones-grado' => [SustentacionController::class, 'getGradoSustentacion'],
        'estadistica/sustentaciones-menciones' => [SustentacionController::class, 'getMenciones'],
        'estadistica/sustentaciones-anio' => [SustentacionController::class, 'getSustentacionesAnio'],
        'estadistica/sustentaciones-participaciones' => [SustentacionController::class, 'getParticipacionDocente'],
        'estadistica/delegado-semestre' => [DelegadoController::class, 'getDelegadosPorSemestre'],
        'estadistica/cursos-programa' => [CursoController::class, 'getCursoPorPrograma'],
        'estadistica/cursos-delegado' => [CursoController::class, 'getCursoPorDelegado'],
        'estadistica/docentes-grado' => [DocenteController::class, 'getDocentesPorGrado'],
        'estadistica/docentes-contrato' => [DocenteController::class, 'getDocentesPorContrato'],
        'estadistica/silabus-semestre' => [SilabusController::class, 'getEntregadosPorSemestre'],
        'estadistica/silabus-programa' => [SilabusController::class, 'getEntregadosPorPrograma'],
        'estadistica/horarios-docente' => [HorarioController::class, 'getTopDocentesConMasCargaHorario'],
        'estadistica/eventos-tipo' => [EventoController::class, 'getEventosByTipo'],
        'estadistica/eventos-anio' => [EventoController::class, 'getEventosByAnio'],
        'estadistica/eventos-mes' => [EventoController::class, 'getEventosByMonth'],
        'estadistica/mesa-de-ayuda-estado' => [MesaDeAyudaController::class, 'getSolicitudesPorEstado'],
        'estadistica/mesa-de-ayuda-prioridad' => [MesaDeAyudaController::class, 'getSolicitudesPorPrioridad'],
        'estadistica/mesa-de-ayuda-tecnico' => [MesaDeAyudaController::class, 'getSolictudesPorTecnico'],
        'estadistica/mesa-de-ayuda-solicitudes-mes' => [MesaDeAyudaController::class, 'getSolicitudesPorMes'],
        'estadistica/mesa-de-ayuda-solicitudes-anio' => [MesaDeAyudaController::class, 'getSolicitudesPorAnio'],
        'estadistica/justificaciones' => [RegistroHorarioController::class, 'getJustificaciones'],
        '/estadistica-encuestas/{formularioId}' => [EstadisticasEncuestaController::class, 'resumenEstadisticas'],
        /* estadisitcas generales de alumnos_inscritos */
        'estadistica/postulantes-semestre' => [AlumnosInscritosController::class, 'cantidadPorSemestre'],
        'estadistica/postulantes-programa' => [AlumnosInscritosController::class, 'cantidadPorPrograma'],
        'estadistica/postulantes-sexo' => [AlumnosInscritosController::class, 'cantidadPorSexo'],
        'estadistica/postulantes-estado' => [AlumnosInscritosController::class, 'cantidadPorEstadoCivil'],
        'estadistica/postulantes-discapacidad' => [AlumnosInscritosController::class, 'cantidadPorDiscapacidad'],
        'estadistica/postulantes-pais' => [AlumnosInscritosController::class, 'cantidadPorPais'],
        'estadistica/postulantes-edad-promedio' => [AlumnosInscritosController::class, 'edadPromedio'],
        'estadistica/postulantes-distribucion-edad' => [AlumnosInscritosController::class, 'distribucionPorEdad'],
        'estadistica/postulantes-tendencia' => [AlumnosInscritosController::class, 'tendenciaUltimosAnios'],
        'estadistica/postulantes-tendencia-crecimiento-programa' => [AlumnosInscritosController::class, 'tendenciaDeCrecimientoPrograma'],
        /* estadisticas de alumnos_inscritos por semestre */
        //nueva ruta
        'estadistica/postulantes-total-semestre/{semestre}' => [AlumnosInscritosController::class, 'totalInscritosSemestre'],
        'estadistica/postulantes-semestre-programa/{semestre}' => [AlumnosInscritosController::class, 'cantidadPorProgramaSemestre'],
        'estadistica/postulantes-sexo-semestre/{semestre}' => [AlumnosInscritosController::class, 'cantidadPorSexoSemestre'],
        'estadistica/postulantes-estado-semestre/{semestre}' => [AlumnosInscritosController::class, 'cantidadPorEstadoCivilSemestre'],
        'estadistica/postulantes-discapacidad-semestre/{semestre}' => [AlumnosInscritosController::class, 'cantidadPorDiscapacidadSemestre'],
        'estadistica/postulantes-pais-semestre/{semestre}' => [AlumnosInscritosController::class, 'cantidadPorPaisSemestre'],
        'estadistica/postulantes-edad-promedio-semestre/{semestre}' => [AlumnosInscritosController::class, 'edadPromedioSemestre'],
        'estadistica/postulantes-distribucion-edad-semestre/{semestre}' => [AlumnosInscritosController::class, 'distribucionPorEdadSemestre'],
        'estadistica/postulantes-programa-edad-promedio-semestre/{semestre}' => [AlumnosInscritosController::class, 'edadPromedioPorPrograma'],
        'estadistica/postulantes-bachiller-promedio-semestre/{semestre}' => [AlumnosInscritosController::class, 'promedioAñoBachiller'],
        'estadistica/postulantes-tasa-cumplimiento/{semestre}' => [AlumnosInscritosController::class, 'tasaCumplimientoVacantes'],
        'estadistica/postulantes-inscripciones/{semestre}' => [AlumnosInscritosController::class, 'estadisticasInscripciones'],
        'estadistica/postulantes-inscripciones-universidad/{semestre}' => [AlumnosInscritosController::class, 'estadisticasInscripcionesUniversidad'],
    ];

    foreach ($estadisticaRoutes as $uri => $action) {
        Route::get($uri, $action);
    }

    $estadisticaRoutesMatriculados = [
        'estadistica/matriculados-total' => [AlumnosMatController::class, 'totalAlumnosMat'],
        'estadistica/matriculados-programa' => [AlumnosMatController::class, 'totalAlumnosMatPorMaestria'],
        'estadistica/matriculados-ciclo' => [AlumnosMatController::class, 'totalAlumnosMatPorCiclo'],
        'estadistica/matriculados-anio-ingreso' => [AlumnosMatController::class, 'totalAlumnosMatPorAnioIngreso'],
        'estadistica/matriculados-fecha-matriculacion' => [AlumnosMatController::class, 'fechaDeMatriculacion'],
        'estadistica/matriculados-maestria-ciclo' => [AlumnosMatController::class, 'totalDeAlumnosPorMaestriaPorCiclo'],
    ];

    foreach ($estadisticaRoutesMatriculados as $uri => $action) {
        Route::get($uri, $action);
    }

    $reporteRoutesAlumnosMat = [
        'reporte/alumnos-mat-total-cursos' => [AlumnosMatController::class, 'totalAlumnosPorCurso'],
        'reporte/alumnos-mat-total-cursos-alumnos' => [AlumnosMatController::class, 'alumnosPorCurso'],
    ];
    foreach ($reporteRoutesAlumnosMat as $uri => $action) {
        Route::get($uri, $action);
    }

    $estadisticasEncuestasRoutes = [
        'estadistica/encuestas/estadisticas-generales/{formularioId}' => [EncuestaController::class, 'estadisticasGenerales'],
        'estadistica/encuestas/estadisticas-por-programa/{formularioId}' => [EncuestaController::class, 'estadisticasPorProgramaGeneral'],
    ];

    foreach ($estadisticasEncuestasRoutes as $uri => $action) {
        Route::get($uri, $action);
    }

    //Rutas para la importación de datos
    Route::post('/test/importar', [TestController::class, 'importar']);
    Route::post('/importar/alumnos-inscritos', [AlumnosInscritosController::class, 'importar']);
    Route::post('/importar/alumnos-matriculados', [AlumnosMatriculadosController::class, 'importar']);
    Route::post('/importar/alumnos-mat', [AlumnosMatController::class, 'importar']);
    Route::post('/importar/encuestas', [EncuestaController::class, 'importar']);
    Route::get('/encuestas/listar-por-formulario', [EncuestaController::class, 'listarPorFormulario']);
    Route::get('/encuestas/evaluacion-docente/{formularioId}', [EncuestaController::class, 'obtenerEvaluacionDocenteDesdeExcel']);
    Route::get('/encuestas/evaluacion-docente-individual/{formularioId}/{docente}', [EncuestaController::class, 'obtenerEvaluacionDocenteDesdeExcelIndividual']);
    Route::get('/encuestas/evaluacion-mesa/{formularioId}', [EncuestaController::class, 'obtenerEvaluacionMesaDesdeExcel']);
    Route::get('/encuestas/listar-docentes', [EncuestaController::class, 'obtenerCursosDocentes']);
    Route::get('/encuestas/evaluacion-cursos/{formularioId}', [EncuestaCursoController::class, 'generarReporteGeneralCursos']);
    Route::get('/reportes/cursos/excel/{formularioId}', [EncuestaCursoController::class, 'exportarReporteGeneralCursosExcel']);
    Route::get('/reportes/docentes/excel/{formularioId}', [EncuestaCursoController::class, 'exportarReporteGeneralDocentesExcel']);
    Route::get('/reportes/alumnos-inscritos/cargo-laboral-pdf/{semestre}', [ReporteController::class, 'obtenerReporteAlumnosInscritosCargoLaboralPdf']);
    Route::get('/reportes/alumnos-inscritos/cargo-laboral', [ReporteController::class, 'obtenerEstadisticasCargos']);
    Route::get('/reportes/alumnos-inscritos/cargo-laboral/{semestre}', [ReporteController::class, 'obtenerEstadisticasCargos']);



    $userRoutes = [
        'delegado/list-delegados' => [DelegadoController::class, 'getDelegadosForUser'],
        'horario/list-horarios' => [HorarioController::class, 'getHorarioForUser'],
        'docente/list-docentes' => [DocenteController::class, 'getDocentesForUser'],
        'evento/list-eventos' => [EventoController::class, 'getEventosForUser'],
        'curso/list-cursos' => [CursoController::class, 'getCursoForUser'],
        'silabu/list-silabus' => [SilabusController::class, 'getSilabusForUser'],
    ];

    foreach ($userRoutes as $uri => $action) {
        Route::get($uri, $action);
    }

    //Rutas de funciones personalizadas
    Route::get('/docentes/{id_docente}/cursos', [DocenteController::class, 'cursos']);
    Route::get('/docentes/{id}/alumnos', [DocenteController::class, 'alumnosPorHorario']);
    Route::get('/docentes/{id}/alumnos-notas', [DocenteController::class, 'getAlumnosAndNotasByHorario']);
    Route::get('/docentes/{id_docente}/horarios', [DocenteController::class, 'getRegistroHorarios']);
    Route::put('/horarios/{id}/update', [HorarioController::class, 'update']);
    Route::put('/registro-horarios/{id_horario}/{semana}', [RegistroHorarioController::class, 'updateJustificacionPorIdYSemana']);
    Route::get('/registro-horarios/{id_horario}/{semana}', [RegistroHorarioController::class, 'show']);
    Route::post('/preguntas/multiple', [PreguntaController::class, 'storeMultiple']);
    Route::get('/preguntas/formulario/{formularioId}', [PreguntaController::class, 'getPreguntasByFormularioId']);
    Route::get('/respuestas/formulario-desempeno/{formularioId}', [EstadisticasEncuestaController::class, 'estadisticasDocentes']);
    Route::get('respuestas/formulario-desempeno-mesa/{formularioId}', [EstadisticasEncuestaController::class, 'estadisticasMesaDePartes']);
    Route::get('reporte/alumnos-programa-inscritos-semestre/{semestre}', [ReporteController::class, 'obtenerAlumnosInscritosPorProgramaSemestre']);
    Route::delete('postulantes-semestre-delete/{semestre}', [AlumnosInscritosController::class, 'deletePostulantesPorSemestre']);
    Route::delete('matriculados-semestre-delete/{semestre}', [AlumnosMatriculadosController::class, 'deleteAlumnosMatriculadosPorSemestre']);
    Route::delete('alumnos-mat-delete/{cod_maestria}', [AlumnosMatController::class, 'deleteAlumnosMat']);
    Route::post('actividades-without-pdf-or-image', [ActividadesController::class, 'storeWithoutPdfOrImage']);
    Route::put('seguimiento-docente/{id}/clase/{numero_clase}', [SeguimientoDocenteController::class, 'updateClase']);
    Route::get('marcacion/historial/{id_curso}/{id_docente}', [RegistroHorarioController::class, 'obtenerMarcacionesCompletas']);

    //Rutas excel
    Route::get('/exportar/notas/{id_horario}', [NotasController::class, 'exportarNotasHorarioExcel']);


    //Ruta de facultades
    Route::get('reporte/facultades', [FacultadesController::class, 'obtenerReporteFacultades']);
    Route::get('estadistica/facultades', [FacultadesController::class, 'tasaCumplimientoVacantes']);


    //Ruta de reporte de alumnos por curso
    Route::post('/reporte-alumnos-cursos', [ReporteAlumnosCursosController::class, 'generar']);

    //Ruta de fusion de cursos y usuarios
    Route::post('/fusion-cursos-usuarios', [FusionController::class, 'fusionar']);
});

//Rutas de la API para el login
Route::post('login', [AuthController::class, 'login']);
Route::post('logout', [AuthController::class, 'logout']);
Route::post('refresh-token', [AuthController::class, 'refreshToken']);

//Rutas de funciones personalizadas
Route::get('horario/{dia?}', [HorarioController::class, 'showHorarioPublic']);
Route::get('/horarios-actualizados', [HorarioController::class, 'obtenerHorariosActualizados']);
Route::get('sustentacion/all', [SustentacionController::class, 'getSustentacionesPublic']);
Route::get('evento/all', [EventoController::class, 'getEventosPublic']);
Route::post('mesa-de-ayuda/solicitud', [MesaDeAyudaController::class, 'createSolicitud']);
Route::get('/formularios-preguntas/{formularioId}', [RespuestaController::class, 'showFormulario']);
Route::get('/formularios-activos', [FormularioController::class, 'showFormulariosActivos']);
Route::post('/respuestas/store', [RespuestaController::class, 'storeRespuestas']);
