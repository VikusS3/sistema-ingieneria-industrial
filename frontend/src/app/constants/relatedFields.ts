import { Curso } from "../types/Curso";
import { Horario } from "../types/Horario";
import { Silabus } from "../types/Silabus";
import { Sustentaciones } from "../types/Sustentaciones";
import { SeguimientoDocente } from "../types/SeguimientoDocenteType";
import { AlumnosMatriculados } from "../types/AlumnosMatriculados";
import { AlumnosMat } from "../types/AlumnosMat";

export const relatedFieldsCursos = {
  programa: (item: Curso) => item.programa.nombre,
  delegado: (item: Curso) => item.delegado.nombre,
};

export const relatedFieldsMatriculados = {
  nombreCompleto: (item: AlumnosMatriculados) => item.alumno + " " + item.dni,
};

export const relatedFieldsMatriculadosMat = {
  nombreCompleto: (item: AlumnosMat) =>
    item.ape_paterno + " " + item.ape_materno + " " + item.nom_alumno,
  asignaturas: (item: AlumnosMat) => item.des_asignaturas,
};

export const relatedFieldsHorarios = {
  aula: (item: Horario) => item.aula?.nombre || "N/A",
  curso: (item: Horario) => item.curso?.nombre || "N/A",
  docente: (item: Horario) =>
    item.docente?.nombre + " " + item.docente?.apellido || "N/A",
  semestre: (item: Horario) => item.semestre?.nombre || "N/A",
};

export const relatedFieldsSilabus = {
  curso: (item: Silabus) => item.curso.nombre,
  docente: (item: Silabus) =>
    item.docente?.nombre + " " + item.docente?.apellido || "N/A",
  programa: (item: Silabus) => item.programa.nombre,
  semestre: (item: Silabus) => item.semestre.nombre,
};

export const relatedFieldsSustentaciones = {
  jurado_presidente: (item: Sustentaciones) =>
    item.jurado_presidente?.nombre + " " + item.jurado_presidente?.apellido,
  jurado_examinador_1: (item: Sustentaciones) =>
    item.jurado_examinador_1?.nombre + " " + item.jurado_examinador_1?.apellido,
  jurado_examinador_2: (item: Sustentaciones) =>
    item.jurado_examinador_2?.nombre + " " + item.jurado_examinador_2?.apellido,
  asesor: (item: Sustentaciones) =>
    item.asesor?.nombre + " " + item.asesor?.apellido,
};

export const relatedFieldsSeguimientoDocente = {
  docente: (item: SeguimientoDocente) =>
    item.docente?.nombre + " " + item.docente?.apellido || "N/A",
  curso: (item: SeguimientoDocente) => item.curso.nombre,
  programa: (item: SeguimientoDocente) => item.curso.programa.nombre,
  ciclo: (item: SeguimientoDocente) => item.curso.ciclo,
  seccion: (item: SeguimientoDocente) => item.curso.seccion,
};
