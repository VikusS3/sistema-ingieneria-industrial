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
} from "lucide-react";

export const reporteOptions = [
  // { icon: Calendar, label: "Horario", href: "/paginas/horario/reportes" },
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
  // { icon: BookOpen, label: "Programas", href: "/paginas/programas/reportes" },
  // { icon: Sun, label: "Semestres", href: "/paginas/semestres/reportes" },
  // { icon: School, label: "Aulas", href: "/paginas/aulas/reportes" },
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
    icon: Calendar,
    label: "Horarios",
    href: "/paginas/horario/reportes",
  },
  // { icon: Users, label: "Usuarios", href: "/paginas/usuarios/reportes" },
];

export const reporteButtons = [
  { code: "MII", title: "MII" },
  { code: "MDE", title: "MDE" },
  { code: "MSCM", title: "MSCM" },
  { code: "MPRLA", title: "MPRLA" },
  { code: "DII", title: "DII" },
  { code: "DGE", title: "DGE" },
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
