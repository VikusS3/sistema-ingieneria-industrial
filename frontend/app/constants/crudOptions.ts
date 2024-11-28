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
} from "lucide-react";

export const crudOperations = [
  { icon: Calendar, label: "Horario", href: "/pages/horario" },
  { icon: GraduationCap, label: "Docentes", href: "/pages/docentes" },
  { icon: UserCheck, label: "Delegados", href: "/pages/delegados" },
  { icon: BookOpen, label: "Programas", href: "/pages/programas" },
  { icon: Sun, label: "Semestres", href: "/pages/semestres" },
  { icon: School, label: "Aulas", href: "/pages/aulas" },
  { icon: Book, label: "Cursos", href: "/pages/cursos" },
  { icon: FileText, label: "Silabus", href: "/pages/silabus" },
  { icon: Speech, label: "Sustentaciones", href: "/pages/sustentaciones" },
  { icon: Tickets, label: "Eventos", href: "/pages/eventos" },
  {
    icon: CalendarDays,
    label: "Calendario de Sustentaciones",
    href: "/pages/calendario",
  },
  {
    icon: CalendarDays,
    label: "Calendario de Eventos",
    href: "/pages/calendarioEventos",
  },
  // { icon: ChartArea, label: "Estadisticas", href: "/pages/estadisticas" },
  { icon: ClipboardMinus, label: "Reportes", href: "/pages/reportes" },
  { icon: HelpCircleIcon, label: "Mesa de Ayuda", href: "/pages/mesaDeAyuda" },
  { icon: PencilRuler, label: "Postulantes", href: "/pages/postulantes" },
  { icon: Users, label: "Usuarios", href: "/pages/usuarios" },
];

export const visualOptions = [
  { icon: Calendar, label: "Horario", href: "/pages/horario/usuario/" },
  { icon: GraduationCap, label: "Docentes", href: "/pages/docentes/usuario/" },
  { icon: UserCheck, label: "Delegados", href: "/pages/delegados/usuario/" },
  { icon: BookOpen, label: "Programas", href: "/pages/programas/usuario/" },
  { icon: Tickets, label: "Eventos", href: "/pages/eventos/usuario/" },
  {
    icon: Speech,
    label: "Sustentaciones",
    href: "/pages/sustentaciones/usuario/",
  },
  { icon: Sun, label: "Semestres", href: "/pages/semestres/usuario/" },
  { icon: School, label: "Aulas", href: "/pages/aulas/usuario/" },
  {
    icon: CalendarDays,
    label: "Calendario de Sustentaciones",
    href: "/pages/calendario/usuario/",
  },
  {
    icon: CalendarDays,
    label: "Calendario de Eventos",
    href: "/pages/calendarioEventos/usuario",
  },

  {
    icon: PencilRuler,
    label: "Postulantes",
    href: "/pages/postulantes/usuario",
  },
  { icon: Book, label: "Cursos", href: "/pages/cursos/usuario/" },
  { icon: FileText, label: "Silabus", href: "/pages/silabus/usuario/" },
  {
    icon: ChartArea,
    label: "Estadisticas",
    href: "/pages/estadisticas/usuario",
  },
  {
    icon: HelpCircleIcon,
    label: "Mesa de Ayuda",
    href: "/pages/mesaDeAyuda/usuario",
  },
];
