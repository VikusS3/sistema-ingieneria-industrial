import {
  Users,
  Calendar,
  GraduationCap,
  UserCheck,
  BookOpen,
  Sun,
  School,
  Book,
} from "lucide-react";

export const crudOperations = [
  { icon: Users, label: "Usuarios", href: "/pages/usuarios" },
  { icon: Calendar, label: "Horario", href: "/pages/horario" },
  { icon: GraduationCap, label: "Docentes", href: "/pages/docentes" },
  { icon: UserCheck, label: "Delegados", href: "/pages/delegados" },
  { icon: BookOpen, label: "Programas", href: "/pages/programas" },
  { icon: Sun, label: "Semestres", href: "/pages/semestres" },
  { icon: School, label: "Aulas", href: "/pages/aulas" },
  { icon: Book, label: "Cursos", href: "/pages/cursos" },
];

export const visualOptions = [
  { icon: Users, label: "Usuarios", href: "/pages/usuarios" },
  { icon: Calendar, label: "Horario", href: "/pages/horario" },
  { icon: GraduationCap, label: "Docentes", href: "/pages/docentes" },
  { icon: UserCheck, label: "Delegados", href: "/pages/delegados" },
  { icon: BookOpen, label: "Programas", href: "/pages/programas" },
  { icon: Sun, label: "Semestres", href: "/pages/semestres" },
  { icon: School, label: "Aulas", href: "/pages/aulas/usuario/" },
  { icon: Book, label: "Cursos", href: "/pages/cursos" },
];
