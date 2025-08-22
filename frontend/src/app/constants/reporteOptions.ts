import {
  GraduationCap,
  UserCheck,
  Book,
  FileText,
  Speech,
  Ticket,
  HelpCircleIcon,
  PersonStanding,
  Calendar,
  BookOpenCheck,
  BookAIcon,
  Coffee,
  NotebookPen,
  Factory,
  Sheet,
  Plane,
} from "lucide-react";

export const reporteOptions = [
  {
    icon: Speech,
    label: "Sustentaciones",
    href: "/paginas/sustentaciones/reportes",
  },
  {
    icon: GraduationCap,
    label: "Docentes",
    href: "/paginas/docentes/reportes",
  },
  { icon: UserCheck, label: "Delegados", href: "/paginas/delegados/reportes" },
  { icon: Book, label: "Cursos", href: "/paginas/cursos/reportes" },
  { icon: FileText, label: "Silabus", href: "/paginas/silabus/reportes" },
  { icon: Ticket, label: "Eventos", href: "/paginas/eventos/reportes" },
  {
    icon: HelpCircleIcon,
    label: "Mesa de Ayuda",
    href: "/paginas/mesaDeAyuda/reportes",
  },
  {
    icon: PersonStanding,
    label: "Alumnos Inscritos",
    href: "/paginas/postulantes/reportes",
  },
  {
    icon: Factory,
    label: "Facultades",
    href: "/paginas/facultades/reportes",
  },
  {
    icon: Calendar,
    label: "Horarios",
    href: "/paginas/horario/reportes",
  },
  {
    icon: Coffee,
    label: "Seguimiento Docente",
    href: "/paginas/seguimientoDocente/reportes",
  },
  {
    icon: BookOpenCheck,
    label: "Ficha de Alumnos Cursos",
    href: "/paginas/matriculados/reportes",
  },
  {
    icon: Plane,
    label: "Egresados",
    href: "/paginas/egresados/reportes",
  },
  {
    icon: BookAIcon,
    label: "Matriculados",
    href: "/paginas/matriculados/reportes-alumnos",
  },
  {
    icon: NotebookPen,
    label: "Asistencia",
    href: "/paginas/asistencia/reportes",
  },
  {
    icon: Sheet,
    label: "Procesamientos Moodle",
    href: "/paginas/procesamientos/reportes",
  },
];

export const reporteButtons = [
  { code: "MII", title: "MII" },
  { code: "MDE", title: "MDE" },
  { code: "MSCM", title: "MSCM" },
  { code: "MPRLA", title: "MPRLA" },
  { code: "DII", title: "DII" },
  { code: "DGE", title: "DGE" },
  { code: "MPM", title: "MPM" },
];

export const reporteMesaDeAyudaButtons = [
  { code: "mesa-de-ayuda-solicitudes-abiertas", title: "Solicitudes Nuevas" },
  {
    code: "mesa-de-ayuda-solicitudes-cerradas",
    title: "Solicitudes Atentidas",
  },
];

export const reporteSustentacionesButtons = [
  { code: "sustentaciones-pdf", title: "Sustentaciones" },
  { code: "sustentaciones-finalizadas", title: "Sustentaciones Realizadas" },
  { code: "sustentaciones-pendientes", title: "Sustentaciones Pendientes" },
];
