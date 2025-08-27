import {
  Users,
  Calendar,
  GraduationCap,
  UserCheck,
  BookOpen,
  Sun,
  School,
  Book,
  FileText,
  Speech,
  ClipboardMinus,
  CalendarDays,
  ChartArea,
  Tickets,
  HelpCircleIcon,
  PencilRuler,
  CalendarCheck2,
  BookCopy,
  TicketsPlane,
  Workflow,
  BookOpenCheck,
  Laugh,
  Factory,
  Plane,
} from "lucide-react";

export const crudOperations = [
  { icon: Calendar, label: "Horario", href: "/paginas/horario" },
  { icon: PencilRuler, label: "Postulantes", href: "/paginas/postulantes" },
  { icon: Laugh, label: "Matriculados", href: "/paginas/matriculados" },
  { icon: Plane, label: "Egresados", href: "/paginas/egresados" },
  { icon: ClipboardMinus, label: "Reportes", href: "/paginas/reportes" },
  { icon: GraduationCap, label: "Docentes", href: "/paginas/docentes" },
  { icon: UserCheck, label: "Delegados", href: "/paginas/delegados" },
  { icon: BookOpen, label: "Programas", href: "/paginas/programas" },
  { icon: Sun, label: "Semestres", href: "/paginas/semestres" },
  { icon: School, label: "Aulas", href: "/paginas/aulas" },
  { icon: Book, label: "Cursos", href: "/paginas/cursos" },
  { icon: Factory, label: "Facultades", href: "/paginas/facultades" },
  { icon: FileText, label: "Silabus", href: "/paginas/silabus" },
  { icon: Speech, label: "Sustentaciones", href: "/paginas/sustentaciones" },
  { icon: Tickets, label: "Eventos", href: "/paginas/eventos" },
  {
    icon: CalendarCheck2,
    label: "Asistencia Docente",
    href: "/paginas/asistenciaDocente",
  },
  {
    icon: BookOpenCheck,
    label: "Seguimiento Docente",
    href: "/paginas/seguimientoDocente",
  },
  {
    icon: CalendarDays,
    label: "Calendario de Sustentaciones",
    href: "/paginas/calendario",
  },
  {
    icon: CalendarDays,
    label: "Calendario de Eventos",
    href: "/paginas/calendarioEventos",
  },
  { icon: BookCopy, label: "Encuestas", href: "/paginas/encuestas" },

  {
    icon: HelpCircleIcon,
    label: "Mesa de Ayuda",
    href: "/paginas/mesaDeAyuda",
  },

  {
    icon: TicketsPlane,
    label: "Vacantes",
    href: "/paginas/vacantes",
  },
  {
    icon: Workflow,
    label: "Actividades",
    href: "/paginas/actividad",
  },
  { icon: Users, label: "Usuarios", href: "/paginas/usuarios" },
  //{ icon: Cog, label: "Configuraciones", href: "/paginas/configuraciones" },
];

export const visualOptions = [
  { icon: Calendar, label: "Horario", href: "/paginas/horario/usuario/" },
  {
    icon: GraduationCap,
    label: "Docentes",
    href: "/paginas/docentes/usuario/",
  },
  { icon: UserCheck, label: "Delegados", href: "/paginas/delegados/usuario/" },
  { icon: BookOpen, label: "Programas", href: "/paginas/programas/usuario/" },
  { icon: Tickets, label: "Eventos", href: "/paginas/eventos/usuario/" },
  {
    icon: Speech,
    label: "Sustentaciones",
    href: "/paginas/sustentaciones/usuario/",
  },
  { icon: Sun, label: "Semestres", href: "/paginas/semestres/usuario/" },
  { icon: School, label: "Aulas", href: "/paginas/aulas/usuario/" },
  {
    icon: CalendarDays,
    label: "Calendario de Sustentaciones",
    href: "/paginas/calendario/usuario/",
  },
  {
    icon: CalendarDays,
    label: "Calendario de Eventos",
    href: "/paginas/calendarioEventos/usuario",
  },
  {
    icon: BookCopy,
    label: "Encuestas",
    href: "/paginas/encuestas/usuario",
  },
  {
    icon: PencilRuler,
    label: "Postulantes",
    href: "/paginas/postulantes/usuario",
  },
  { icon: Book, label: "Cursos", href: "/paginas/cursos/usuario/" },
  { icon: FileText, label: "Silabus", href: "/paginas/silabus/usuario/" },
  {
    icon: ChartArea,
    label: "Estadisticas",
    href: "/paginas/estadisticas/usuario",
  },
  {
    icon: HelpCircleIcon,
    label: "Mesa de Ayuda",
    href: "/paginas/mesaDeAyuda/usuario",
  },
];

export const sustentacionesOptions = [
  {
    icon: Speech,
    label: "Sustentaciones",
    href: "/paginas/sustentaciones/rol-sustentacion",
  },

  {
    icon: CalendarDays,
    label: "Calendario de Sustentaciones",
    href: "/paginas/calendario/rol-sustentacion",
  },
  {
    icon: ClipboardMinus,
    label: "Reportes Sustentaciones",
    href: "/paginas/sustentaciones/rol-sustentacion/reportes",
  },
];

export const eventosOptions = [
  {
    icon: Tickets,
    label: "Eventos",
    href: "/paginas/eventos/rol-eventos",
  },
  {
    icon: CalendarDays,
    label: "Calendario de Eventos",
    href: "/paginas/calendarioEventos/rol-eventos",
  },
  {
    icon: ClipboardMinus,
    label: "Reportes Eventos",
    href: "/paginas/eventos/rol-eventos/reportes",
  },
];
