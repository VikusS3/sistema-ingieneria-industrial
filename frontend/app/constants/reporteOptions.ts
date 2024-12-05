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
  // { icon: Calendar, label: "Horario", href: "/pages/horario/reportes" },
  {
    icon: Speech,
    label: "Sustentaciones",
    href: "/pages/sustentaciones/reportes",
  },
  { icon: GraduationCap, label: "Docentes", href: "/pages/docentes/reportes" },
  { icon: UserCheck, label: "Delegados", href: "/pages/delegados/reportes" },
  // { icon: BookOpen, label: "Programas", href: "/pages/programas/reportes" },
  // { icon: Sun, label: "Semestres", href: "/pages/semestres/reportes" },
  // { icon: School, label: "Aulas", href: "/pages/aulas/reportes" },
  { icon: Book, label: "Cursos", href: "/pages/cursos/reportes" },
  { icon: FileText, label: "Silabus", href: "/pages/silabus/reportes" },
  { icon: Ticket, label: "Eventos", href: "/pages/eventos/reportes" },
  {
    icon: HelpCircleIcon,
    label: "Mesa de Ayuda",
    href: "/pages/mesaDeAyuda/reportes",
  },
  {
    icon: PersonStanding,
    label: "Alumnos Inscritos",
    href: "/pages/postulantes/reportes",
  },
  {
    icon: Calendar,
    label: "Horarios",
    href: "/pages/horario/reportes",
  },
  // { icon: Users, label: "Usuarios", href: "/pages/usuarios/reportes" },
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
