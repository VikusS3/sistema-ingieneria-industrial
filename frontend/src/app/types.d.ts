export interface Aula {
  id_aula: number;
  capacidad: number;
  nombre: string;
}

export interface Programa {
  id_programa: number;
  codigo: string;
  nombre: string;
  descripcion: string;
}

export interface Vacantes {
  id: number;
  programa: string;
  vacantes_disponibles: number;
}

export interface Delegado {
  id_delegado: number;
  nombre: string;
  dni: string;
  telefono: string;
  semestre: string;
  email: string;
  estado: string;
}

export interface Actividad {
  created_at: Date;
  descripcion: string;
  estado: string;
  evidencia_enlace: string;
  evidencia_imagen: string;
  evidencia_pdf: string;
  fecha_actividad: string;
  id: number;
  nombre_empleado: string;
  observaciones: string;
  responsable_supervision: string;
  tipo_actividad: string;
  updated_at: Date;
  pdf_url: string;
  imagen_url: string;
}

export interface DelegadoSemestreStats {
  semestre: string;
  cantidad: number;
}

export interface Semestre {
  id_semestre: number;
  nombre: string;
  fecha_inicio: string;
  fecha_fin: string;
  estado: string;
}

export interface Docente {
  id_docente: number;
  nombre: string;
  apellido: string;
  biografia: string;
  dni: string;
  grado_academico: string;
  telefono: string;
  cumpleanios: string;
  email: string;
  contrato: string;
  estado: string;
}

export interface DocenteCurso {
  docente: string;
  cursos: CursoHorario[];
}

export interface CursoHorario {
  id_horario: number;
  curso: string;
  aula: string;
  semestre: string;
  dia: string;
  hora_inicio: string;
  hora_fin: string;
  modalidad: string;
  estado: string;
}

export interface AlumnosInscritos {
  id: number;
  nro: number;
  facultad: string | null;
  programa: string;
  semestre: string;
  codigo_postulante: number;
  apellido_paterno: string;
  apellido_materno: string;
  nombres: string;
  nro_documento: string;
  nro_secuencia: string;
  telefono_fijo: string;
  telefono_celular: string;
  correo_electronico: string;
  fecha_nacimiento: string;
  pais: string;
  sexo: string;
  estado_civil: string;
  domicilio: string;
  bachiller: string;
  universidad_bachiller: string;
  año_bachiller: string;
  magister: string | null;
  universidad_magister: string | null;
  año_magister: string;
  centro_laboral: string;
  cargo_actual: string;
  año_cargo: string;
  fecha_hora_inscripcion: string;
  ap_casada: string;
  discapacidad: string;
  tipo_discapacidad: string | null;
}

export interface Formulario {
  id: number;
  nombre: string;
  descripcion: string;
  creado_por: string;
  estado: number;
}

export interface FormularioPregunta {
  creado_por: string;
  nombre: string;
  descripcion: string;
  estado: number;
  id: number;
  preguntas: Pregunta[];
}

export interface FormularioEncuestaProps {
  formulario: {
    nombre: string;
    preguntas: {
      tipo_pregunta: string;
      id: number;
      pregunta: string;
      opciones: string[];
      orden: number;
    }[];
  };
  onSubmit: (nombre: string, correo: string) => void;
  handleChange: (preguntaId: number, value: string) => void;
}

export interface Pregunta {
  formulario_id: number;
  id: number;
  opciones: Array<null | string>;
  orden: number;
  pregunta: string;
  tipo_pregunta: string;
  pregunta_padre_id?: number | null; // ID de la pregunta padre (opcional)
  condiciones_visibilidad?: string[]; // Condiciones de visibilidad (opcional)
}

export interface PreguntaListProps {
  formularioId: number;

  preguntas: Pregunta[];

  error?: string;

  onPreguntaChange: (id: number) => void;

  handleDeletePregunta: (id: number) => void;
}

export interface AlumnosInscritosResponse {
  current_page: number;
  data: AlumnosInscritos[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface DocenteGradoStats {
  grado_academico: string;
  total: number;
}

export interface DocenteContratoStats {
  contrato: string;
  total: number;
}

export interface Curso {
  id_curso: number;

  nombre: string;

  ciclo: string;

  seccion: string;

  creditaje: number;

  programa: Programa;

  delegado: Delegado;
}

export interface Horario {
  id_horario: number;
  dia: string;
  hora_inicio: string;
  hora_fin: string;
  aula: Aula;
  curso: Curso;
  docente: Docente;
  semestre: Semestre;
  estado: string;
  modalidad: string;
}

export interface RegistroHorario {
  id_registro: number;
  id_horario: number;
  unique_id: string;
  fecha: string;
  semana: string;
  hora_entrada: string;
  hora_salida: string;
  justificacion: string;
  docente: string;
  curso: string;
  semestre: string;
  fecha_exacta_inicio: string;
}

export interface HorarioCargaDocenteStats {
  docente: string;
  total_horas: number;
}
export interface Silabus {
  id_silabus: number;
  docente: Docente;
  semestre: Semestre;
  programa: Programa;
  curso: Curso;
  pdf: File | null;
  entregado: boolean;
  pdf_url?: string;
}

export interface Eventos {
  id_evento: number;
  tipo: string;
  nombre: string;
  dia: string;
  hora: string;
  lugar: string;
  ponentes: string;
  detalles: string;
  estado: string;
}

export interface EventosTipoStats {
  tipo: string;
  total: number;
}

export interface EventosAnioStats {
  anio: number;
  total: number;
}

export interface EventosMesStats {
  mes: number;
  total: number;
  mes_nombre: string;
}
export interface SilabusSemestreStats {
  semestre: string;
  cantidad: number;
}

export interface SIlabusProgramaStats {
  programa: string;
  cantidad: number;
}

export interface Sustentaciones {
  id_sustentacion: number;
  nombre_sustentador: string;
  grado_sustentar: string;
  mencion: string;
  nombre_tesis: string;
  jurado_presidente: Docente;
  jurado_examinador_1: Docente;
  jurado_examinador_2: Docente;
  asesor: Docente;
  dia: string;
  hora: string;
  lugar: string;
  estado: string;
}

export interface GradoSustentacionesStats {
  grado_sustentar: string;
  total: number;
}

export interface SustentacionesMencionStats {
  mencion: string;
  total: number;
}

export interface SustentacionesAnioStats {
  anio: number;
  total: number;
}

export interface SustentacionesDocentesStats {
  docente_id: string;
  presidente: number;
  examinador_1: number;
  examinador_2: number;
  asesor: number;
}

export interface CursoResponse {
  current_page: number;
  data: Curso[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface CursoProgramaStats {
  programa: string;
  total: number;
}

export interface CursoDelegadoStats {
  delegado: string;
  total: number;
}

export interface PostulanteProgramaStats {
  cantidad: number;
  programa: string;
}

export interface PostulanteSemestreStats {
  nombre: string;
  cantidad_registros: number;
}

export interface PostulanteSexoStats {
  cantidad: number;
  sexo: string;
}

export interface PostulantesEstadoStats {
  estado_civil: string;
  cantidad: number;
}

export interface PostulantesInscritosPorDiaStats {
  cantidad: number;
  fecha: string;
  total_acumulado: string;
}
export interface PostulantesDiscapacidadStats {
  cantidad: number;
  discapacidad: string;
}
export interface PostulantesUniversidadStats {
  cantidad: number;
  universidad_bachiller: string;
}
export interface PostulantesCantidadStats {
  total_inscritos: number;
}

export interface PostulantesPaisStats {
  cantidad: number;
  pais: string;
}
export interface PostulantesEdadPromedioStats {
  edad_promedio: string;
}

export interface PostulantesDistribucionEdadStats {
  rango_edad: string;
  total: number;
}

export interface PostulantesTasaVacantesStats {
  porcentaje_cumplimiento: string;
  programa: string;
  total_postulantes: number;
  vacantes: number;
}

export interface SustentacionesResponse {
  current_page: number;
  data: Sustentaciones[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface SilabusPdf {
  id_docente: number;
  id_semestre: number; // Add this line
  id_programa: number;
  id_curso: number;
  pdf_url?: string;
  entregado: boolean;
}

export interface SilabusFormData {
  id_docente: number;
  id_semestre: number;
  id_programa: number;
  id_curso: number;
  pdf: File | null;
  entregado: boolean;
}

export interface SilabusResponse {
  current_page: number;
  data: Silabus[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface Horario {
  id_horario: number;
  hora_inicio: string;
  hora_fin: string;
  dia: string;
  id_aula: number;
  id_curso: number;
  id_docente: number;
  id_semestre: number;
  estado: string;
  modalidad: string;
  created_at: string;
  updated_at: string;
  aula: Aula;
  docente: Docente;
  semestre: Semestre;
  curso: Curso;
}

export interface Paginacion {
  current_page: number;
  data: Horario[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: { url: string | null; label: string; active: boolean }[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface HorariosResponse {
  data: Paginacion;
  lastUpdated: string;
}
export interface DocenteResponse {
  current_page: number;
  data: Docente[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface DelegadoResponse {
  current_page: number;
  data: Delegado[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface EventosResponse {
  current_page: number;
  data: Eventos[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface Usuario {
  id_usuario: number;
  nombre: string;
  apellido: string;
  correo: string;
  dni: string;
  rol: string;
  estado: string;
}

export interface MesaDeAyuda {
  id_mesa_de_ayuda: number;
  nombres_apellidos: string;
  correo: string;
  numero_celular: string;
  codigo: string;
  tipo_usuario: string;
  tema: string;
  descripcion: string;
  prioridad: string;
  fecha_hora_registro: string;
  fecha_hora_atencion: string;
  atendido_por: string;
  informacion_de_tecnico: string;
  calificacion: string;
  estado: string;
}

export interface MesaDeAyudaResponse {
  current_page: number;
  data: MesaDeAyuda[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface MesaDeAyudaEstadoStats {
  estado: string;
  total: number;
}

export interface MesaDeAyudaPrioridadStats {
  prioridad: string;
  total: number;
}

export interface MesaDeAyudaTecnicoStats {
  atendido_por: string;
  total: number;
}

export interface MesaDeAyudaMesStats {
  mes: string;
  total: number;
}

export interface RegistroJustificacionesStats {
  total_horarios: number;
  horarios_con_justificacion: number;
  horarios_sin_justificacion: number;
}

export interface UserCardProps {
  usuario: Usuario[];
  onUserChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface SemestreCardProps {
  semestre: Semestre;
  onSemestreChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface SemestreCardUserProps {
  semestre: Semestre;
}

export interface AulaCardProps {
  aula: Aula;
  onAulaChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface AulaCardUserProps {
  aula: Aula;
}

export interface ProgramaCardProps {
  programa: Programa;
  onProgramaChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface VacantesCardProps {
  vacante: Vacantes;
  onVacanteChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface ProgramaCardUserProps {
  programa: Programa;
}

export interface CursosTableProps {
  cursos: Curso[];
  onCursoChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface CursosTableUserProps {
  cursos: Curso[];
}

export interface MesaDeAyudaTableProps {
  mesaDeAyuda: MesaDeAyuda[];
  onMesaDeAyudaChange: (id: number) => void;
  handleDelete: (id: number) => void;
  //! se cambio el tipo de parametro de la funcion handleDownloadFichaTecnica
  handleDownloadFichaTecnica: (nombres_apellidos: string) => void;
}

export interface MesaDeAyudaTableUserProps {
  mesaDeAyuda: MesaDeAyuda[];
}

export interface DelegadoTableProps {
  delegados: Delegado[];
  onDelegadoChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface FormularioTableProps {
  formularios: Formulario[];
  onFormularioChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface CursosTableProps {
  cursos: Curso[];
  onCursoChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface SustentacionesTableProps {
  sustentaciones: Sustentaciones[];
  onSustentacionChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface DelegadoTableUserProps {
  delegados: Delegado[];
}

export interface EventosTableProps {
  eventos: Eventos[];
  onEventoChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface EventosTableUserProps {
  eventos: Eventos[];
}

export interface DocenteTableProps {
  docentes: Docente[];
  onDocenteChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface RegistroHorarioTableProps {
  registroHorarios: RegistroHorario[];
  onRegistroHorarioChange: (id: number, semana: number) => void;
  handleDelete: (id: number) => void;
}

export interface AlumnosInscritosTableProps {
  alumnosInscritos: AlumnosInscritos[];
}

export interface DocenteTableUserProps {
  docentes: Docente[];
}

export interface HorarioTableProps {
  horarios: Horario[];
  onHorarioChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface SilabusTableProps {
  silabus: Silabus[];
  onSilabusChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface ActividadTableProps {
  actividades: Actividad[];
  onActividadChange: (id: number) => void;
  handleDelete: (id: number) => void;
  handleDownloadFichaEvidencia: (
    id: number,
    nombre: string,
    fecha: string
  ) => void;
}

export interface HorarioTableUserProps {
  horarios: Horario[];
}

export interface SilabusTableUserProps {
  silabus: Silabus[];
}

export interface SustentacionesTableUserProps {
  sustentaciones: Sustentaciones[];
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string[];
    hoverBackgroundColor: string[];
  }[];
}

export interface ChartData2<T extends keyof ChartTypeRegistry = "bar"> {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string[];
    hoverBackgroundColor?: string[];
    borderColor: string[];
    borderWidth?: number;
    yAxisID: string;
    type?: T; // Hacer el tipo opcional y basado en el genérico
  }[];
}

export interface EstadisticasEncuestaResponse {
  total_respuestas: {
    headers: object;
    original: {
      total_respuestas: number;
    };
    exception: null | string;
  };
  respuestas_por_tipo: {
    headers: object;
    original: {
      respuestas_por_tipo: {
        [key: string]: number;
      };
    };
    exception: null | string;
  };
  respuestas_por_opcion: {
    headers: object;
    original: {
      respuestas_por_opcion: {
        [key: string]: {
          [opcion: string]: number;
        };
      };
    };
    exception: null | string;
  };
  respuestas_mas_comunes: {
    headers: object;
    original: {
      respuestas_mas_comunes: {
        [key: string]: Array<{
          respuesta: string;
          total: number;
        }>;
      };
    };
    exception: null | string;
  };
  estadisticas_docentes: ResponseWrapper<{
    estadisticas_docentes: {
      [docente: string]: {
        total_respuestas: number;
        promedio: number;
        distribucion: { [key: string]: number };
      };
    };
  }>;
}

export interface ResponseWrapper<T> {
  headers: object;
  original: T;
  exception: null | string;
}

export interface EstadisticaDesempenoDocente {
  [key: string]: {
    pregunta: string;
    total_respuestas: number;
    maximo: number;
    obtenido: number;
    porcentaje: number;
    calificacion_vigesimal: number;
  }[];
}

export interface DesempenoCursos {
  [curso: string]: EstadisticaDesempenoDocente[];
}

export interface OpcionesInputProps {
  opciones: (string | null)[];
  setOpciones: React.Dispatch<React.SetStateAction<(string | null)[]>>;
}

export interface SearchField {
  label: string;
  value: string; // Cambiado a string
}

export interface SearchBarProps {
  fields: SearchField[];
  onSearch: (field: string, query: string) => void;
}

export interface AsistenciaDocenteFormProps {
  registroId?: number;
  selectedSemana?: number | null;
  onJustificacionChange?: () => void;
  onSubmitSuccess?: () => void;
}

export interface RegistroAsistenciaDocenteListProps {
  shouldRefresh: boolean;
  onAsistenciaDocenteChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface AulaFormProps {
  aulaId?: number; // Para distinguir entre crear y editar
  onAulaChange: (id?: number) => void; // Prop para notificar al padre que se cambió el aula
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se guardó el aula
}

export interface AulaListProps {
  shouldRefresh: boolean;
  onAulaChange: (id?: number) => void;
  isModalOpen: boolean; // Nuevo prop para saber si el modal está abierto
}

export interface DelegadoFormProps {
  delegadoId?: number; // Para distinguir entre crear y editar
  onDelegadoChange: (id?: number) => void; // Prop para notificar al padre que se cambió el delegado
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se creó o editó el delegado
}

export interface DelegadoListProps {
  shouldRefresh: boolean;
  onDelegadoChange: (id?: number) => void;
  isModalOpen: boolean;
}

export interface DelegadoListUserProps {
  shouldRefresh: boolean;
  onDelegadoChange: (id?: number) => void;
}

export interface DocenteListProps {
  shouldRefresh: boolean;
  onDocenteChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface DocenteFormProps {
  docenteId?: number; // Para distinguir entre crear y editar
  onDocenteChange: (id?: number) => void; // Prop para notificar al padre que se cambió el docente
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se guardó el docente
}

export interface DocenteListProps {
  shouldRefresh: boolean;
  onDocenteChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface FormularioListProps {
  formularioId?: number;
  onFormularioChange: (id?: number) => void;
  onSubmitSuccess: () => void;
}

export interface PreguntasFormProps {
  formularioId: number;
  preguntaId?: number;
  onPreguntaChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface PreguntaListProps {
  shouldRefresh: boolean;
  formularioId: number;
  onPreguntaChange: (id?: number) => void;
  isModalOpen: boolean;
}

export interface EventoFormProps {
  eventoId?: number; // Para distinguir entre crear y editar
  onEventoChange: (id?: number) => void; // Prop para notificar al padre que se cambió el evento
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se guardó el evento
}

export interface EventoListProps {
  shouldRefresh: boolean;
  onEventoChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface HorarioListProps {
  shouldRefresh: boolean;
  onHorarioChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface HorarioFormProps {
  horarioId?: number;
  onHorarioChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface MesaDeAyudaListUserProps {
  shouldRefresh: boolean;
  onMesaDeAyudaChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface MesaAyudaFormProps {
  mesaDeAyudaId?: number; // Para distinguir entre crear y editar
  onMesaDeAyudaChange?: (id?: number) => void; // Prop para notificar al padre que se cambió el docente
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se guardó el docente
  editableFields?: string[]; // Lista de campos editables
  className?: string;
}

export interface MesaAyudaListProps {
  shouldRefresh: boolean;
  onMesaAyudaChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface ProgramaFormProps {
  programaId?: number;
  onProgramaChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface ProgramaListProps {
  shouldRefresh: boolean;
  onProgramaChange: (id?: number) => void;
  isModalOpen: boolean;
}

export interface SemestreListProps {
  shouldRefresh: boolean;
  onSemestreChange: (id?: number) => void;
}

export interface SemestreFormProps {
  semestreId?: number;
  onSemestreChange?: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface SemestreListProps {
  shouldRefresh: boolean;
  onSemestreChange: (id?: number) => void;
  isModalOpen: boolean;
}

export interface VacantesFormProps {
  vacanteId?: number;
  onVacanteChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}
export interface VacantesListProps {
  shouldRefresh: boolean;
  onVacanteChange: (id?: number) => void;
  isModalOpen?: boolean;
}
export interface SilabusListUserProps {
  shouldRefresh: boolean;
  onSilabusChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface SilabusFormProps {
  silabusId?: number;
  onSilabusChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}
export interface ActividadFormProps {
  actividadId?: number;
  onActividadChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface SilabusListProps {
  shouldRefresh: boolean;
  onSilabusChange: (id?: number) => void;
  isModalOpen?: boolean;
}
export interface ActividadListProps {
  shouldRefresh: boolean;
  onActividadChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface SustentacionesFormProps {
  sustentacionId?: number;
  onSustentacionChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface SustentacionesListProps {
  shouldRefresh: boolean;
  onSustentacionChange: (id?: number) => void;
  isModalOpen?: boolean;
}
