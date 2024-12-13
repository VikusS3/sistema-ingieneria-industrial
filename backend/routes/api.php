<?php

use App\Http\Controllers\AlumnosInscritosController;
use App\Http\Controllers\AulaController;
use App\Http\Controllers\CursoController;
use App\Http\Controllers\DelegadoController;
use App\Http\Controllers\DocenteController;
use App\Http\Controllers\EventoController;
use App\Http\Controllers\HorarioController;
use App\Http\Controllers\MesaDeAyudaController;
use App\Http\Controllers\ProgramaController;
use App\Http\Controllers\RegistroHorarioController;
use App\Http\Controllers\ReporteController;
use App\Http\Controllers\SemestreController;
use App\Http\Controllers\SilabusController;
use App\Http\Controllers\SustentacionController;
use App\Http\Controllers\TestController;
use App\Http\Controllers\UsuarioController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

//rutas protegidas
Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('programas', ProgramaController::class);
    Route::apiResource('delegados', DelegadoController::class);
    Route::apiResource('docentes', DocenteController::class);
    Route::apiResource('aulas', AulaController::class);
    Route::apiResource('semestres', SemestreController::class);
    Route::apiResource('cursos', CursoController::class);
    Route::apiResource('horarios', HorarioController::class);
    Route::apiResource('usuarios', UsuarioController::class);
    Route::apiResource('silabus', SilabusController::class);
    Route::apiResource('sustentaciones', SustentacionController::class);
    Route::apiResource('eventos', EventoController::class);
    Route::apiResource('mesa-de-ayuda', MesaDeAyudaController::class);
    Route::apiResource('alumnos-inscritos', AlumnosInscritosController::class);
    Route::apiResource('registro-horarios', RegistroHorarioController::class);

    Route::get('docente/activos-list', [DocenteController::class, 'showDocentesActivos']);
    Route::get('curso/all-cursos', [CursoController::class, 'showAll']);
    Route::put('silabus/{id}/pdf', [SilabusController::class, 'updatePdf']);
    Route::get('delegado/activos-list', [DelegadoController::class, 'showDelegadosActivos']);

    //Rutas para los reportes de docentes
    Route::get('reporte/docentes-pdf', [ReporteController::class, 'obtenerReporteDocentesPdf']);
    Route::get('reporte/docentes', [ReporteController::class, 'obtenerReporteDocentes']);
    Route::get('reporte/docentes-activos', [ReporteController::class, 'obtenerDocentesActivos']);
    Route::get('reporte/docentes-inactivos', [ReporteController::class, 'obtenerDocentesInactivos']);
    Route::get('reporte/docentes-grado/{grado}', [ReporteController::class, 'obtenerDocentesPorGrado']);
    Route::get('reporte/docentes-contrato/{contrato}', [ReporteController::class, 'obtenerDocentesPorContratoPdf']);
    Route::get('reporte-horario/{id_docente}', [ReporteController::class, 'obtenerHorarioPorDocentePdf']);
    Route::get('reporte/asistencia-docente/{id_docente}', [ReporteController::class, 'obtenerAsistenciasPorDocentePdf']);

    //Rutas para los reportes de sustentaciones
    Route::get('reporte/sustentaciones-pdf', [ReporteController::class, 'obtenerReporteSustentacionesPdf']);
    Route::get('reporte/sustentaciones', [ReporteController::class, 'obtenerReporteSustentaciones']);
    Route::get('reporte/sustentaciones-pendientes', [ReporteController::class, 'obtenerSustentacionesPendientesPdf']);
    Route::get('reporte/sustentaciones-finalizadas', [ReporteController::class, 'obtenerSustentacionesFinalizadasPdf']);

    //Rutas para los reportes de silabus
    Route::get('reporte/silabus-pdf', [ReporteController::class, 'obtenerReporteSilabusEntregadosPdf']);
    Route::get('reporte/silabus-no-entregados', [ReporteController::class, 'obtenerSilabusNoEntregados']);
    Route::get('reporte/silabus', [ReporteController::class, 'obtenerReporteSilabus']);
    Route::get('/reporte/silabus-programa/{codigoPrograma}', [ReporteController::class, 'obtenerSilabusEntregadosPorPrograma']);


    //Rutas para los reportes de delegaods
    Route::get('reporte/delegados-pdf', [ReporteController::class, 'obtenerReporteDelegadosActivosPdf']);

    //Rutas para los reportes de cursos
    Route::get('/reporte-cursos/{codigoPrograma}', [ReporteController::class, 'obtenerReporteCursosPdf']);
    Route::get('reporte/cursos', [ReporteController::class, 'obtenerReporteCursos']);

    //Rutas para el reporte de eventos
    Route::get('reporte/eventos-pdf', [ReporteController::class, 'obtenerReporteEventosPdf']);
    //ruta para obtener los eventos segun el mes y año
    Route::get('/reporte-eventos/{mes}/{año}', [ReporteController::class, 'obtenerEventosPorMesyAño']);


    //Rutas para los reportes de Mesa de Ayuda
    Route::get('reporte-mesa/mesa-de-ayuda-solicitudes-abiertas', [ReporteController::class, 'getSolicitudesMesaDeAyudaAbiertasPdf']);
    Route::get('reporte-mesa/mesa-de-ayuda-solicitudes-cerradas', [ReporteController::class, 'getSolicitudesMesaDeAyudaCerradasPdf']);
    Route::get('reporte-mesa/{mes}/{año}', [ReporteController::class, 'getSolicitudesMesaDeAyudaMesyAñoPdf']);
    Route::get('reporte-mesa-ft/ficha-tecnica/{id}', [ReporteController::class, 'getSolicitudFichaTecnicaPdf']);

    //Rutas para los reportes de alumnos inscritos
    Route::get('reporte/alumnos-inscritos-pdf', [ReporteController::class, 'obtenerAlumnosInscritosPdf']);


    /*
        Rutas para las estadisticas 
    */

    //Rutas para las estadisticas sustentaciones
    Route::get('estadistica/sustentaciones-grado', [SustentacionController::class, 'getGradoSustentacion']);
    Route::get('estadistica/sustentaciones-menciones', [SustentacionController::class, 'getMenciones']);
    Route::get('estadistica/sustentaciones-anio', [SustentacionController::class, 'getSustentacionesAnio']);
    Route::get('estadistica/sustentaciones-participaciones', [SustentacionController::class, 'getParticipacionDocente']);

    //Rutas para las estadisticas de delegados
    Route::get('/estadistica/delegado-semestre', [DelegadoController::class, 'getDelegadosPorSemestre']);

    //Rutas para las estadisticas de cursos
    Route::get('/estadistica/cursos-programa', [CursoController::class, 'getCursoPorPrograma']);
    Route::get('/estadistica/cursos-delegado', [CursoController::class, 'getCursoPorDelegado']);

    //Rutas para las estadisticas de docentes
    Route::get('/estadistica/docentes-grado', [DocenteController::class, 'getDocentesPorGrado']);
    Route::get('/estadistica/docentes-contrato', [DocenteController::class, 'getDocentesPorContrato']);

    //Rutas para las estadisticas de silabus
    Route::get('/estadistica/silabus-semestre', [SilabusController::class, 'getEntregadosPorSemestre']);
    Route::get('/estadistica/silabus-programa', [SilabusController::class, 'getEntregadosPorPrograma']);

    //Rutas para las estadisticas de horarios
    Route::get('/estadistica/horarios-docente', [HorarioController::class, 'getCargaHorarioDocente']);

    //Rutas para las estadisticas de eventos
    Route::get('/estadistica/eventos-tipo', [EventoController::class, 'getEventosByTipo']);
    Route::get('/estadistica/eventos-anio', [EventoController::class, 'getEventosByAnio']);
    Route::get('/estadistica/eventos-mes', [EventoController::class, 'getEventosByMonth']);

    //Rutas para las estadisticas de Mesa de Ayuda
    Route::get('/estadistica/mesa-de-ayuda-estado', [MesaDeAyudaController::class, 'getSolicitudesPorEstado']);
    Route::get('/estadistica/mesa-de-ayuda-prioridad', [MesaDeAyudaController::class, 'getSolicitudesPorPrioridad']);
    Route::get('/estadistica/mesa-de-ayuda-tecnico', [MesaDeAyudaController::class, 'getSolictudesPorTecnico']);
    Route::get('/estadistica/mesa-de-ayuda-solicitudes-mes', [MesaDeAyudaController::class, 'getSolicitudesPorMes']);
    Route::get('/estadistica/mesa-de-ayuda-solicitudes-anio', [MesaDeAyudaController::class, 'getSolicitudesPorAnio']);

    //Rutas para las estadisticas de registro de horario
    Route::get('/estadistica/justificaciones', [RegistroHorarioController::class, 'getJustificaciones']);




    //ruta para subida de archivos
    Route::post('/test/importar', [TestController::class, 'importar']);
    Route::post('/importar/alumnos-inscritos', [AlumnosInscritosController::class, 'importar']);

    //rutas para las tablas para los usuarios
    Route::get('delegado/list-delegados', [DelegadoController::class, 'getDelegadosForUser']);
    Route::get('horario/list-horarios', [HorarioController::class, 'getHorarioForUser']);
    Route::get('docente/list-docentes', [DocenteController::class, 'getDocentesForUser']);
    Route::get('evento/list-eventos', [EventoController::class, 'getEventosForUser']);
    Route::get('curso/list-cursos', [CursoController::class, 'getCursoForUser']);
    Route::get('silabu/list-silabus', [SilabusController::class, 'getSilabusForUser']);

    //rutaa para los cursos de cada docente y marcacion de horario
    Route::get('/docentes/{id_docente}/cursos', [DocenteController::class, 'cursos']);
    Route::get('/docentes/{id_docente}/horarios', [DocenteController::class, 'getRegistroHorarios']);
    Route::put('/horarios/{id}/update', [HorarioController::class, 'update']);
    Route::put('/registro-horarios/horario/{id_horario}/justificacion', [RegistroHorarioController::class, 'updateJustificacionPorHorario']);
    Route::get('/horarios-actualizados', [HorarioController::class, 'obtenerHorariosActualizados']);
});

Route::post('login', [UsuarioController::class, 'login']);
//Rutas de la API para el login

//Rutas de funciones personalizadas
Route::get('horario/{dia?}', [HorarioController::class, 'showHorarioPublic']);
Route::get('sustentacion/all', [SustentacionController::class, 'getSustentacionesPublic']);
Route::get('evento/all', [EventoController::class, 'getEventosPublic']);
Route::post('mesa-de-ayuda/solicitud', [MesaDeAyudaController::class, 'createSolicitud']);
