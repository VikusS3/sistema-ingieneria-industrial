/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchHorarioDetails,
  createHorario,
  updateHorario,
} from "@/src/app/services/horarioServices";
import { toast } from "sonner";
import { fetchAulas } from "@/src/app/services/aulaServices";
import { Aula } from "@/src/app/types";
import { fetchCursosAll } from "@/src/app/services/cursosServices";
import { Curso } from "@/src/app/types";
import { fetchDocentesActivos } from "@/src/app/services/docenteService";
import { Docente } from "@/src/app/types";
import { fetchSemestres } from "@/src/app/services/semestreServices";
import { Semestre } from "@/src/app/types";

export const useHorarioForm = (
  horarioId?: number,
  onHorarioChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [hora_inicio, setHoraInicio] = useState("");
  const [hora_fin, setHoraFin] = useState("");
  const [dia, setDia] = useState("");
  const [id_aula, setIdAula] = useState(0);
  const [id_curso, setIdCurso] = useState(0);
  const [id_docente, setIdDocente] = useState(0);
  const [id_semestre, setIdSemestre] = useState(0);
  const [estado, setEstado] = useState("");
  const [modalidad, setModalidad] = useState("");
  const [aulas, setAulas] = useState<Aula[]>([]);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [docentes, setDocentes] = useState<Docente[]>([]);
  const [semestres, setSemestres] = useState<Semestre[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch aulas, cursos, docentes y semestres data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [aulasData, cursosData, docentesData, semestresData] =
          await Promise.all([
            fetchAulas(),
            fetchCursosAll(),
            fetchDocentesActivos(),
            fetchSemestres(),
          ]);
        setAulas(aulasData);
        setCursos(cursosData);
        setDocentes(docentesData);
        setSemestres(semestresData);
      } catch (error) {
        console.error(error);
        toast.error("Error al cargar los datos");
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (horarioId) {
      setLoading(true);
      const fetchDetails = async () => {
        try {
          if (horarioId) {
            const horario = await fetchHorarioDetails(horarioId);
            setHoraInicio(horario.hora_inicio);
            setHoraFin(horario.hora_fin);
            setDia(horario.dia);
            setIdAula(horario.aula.id_aula);
            setIdCurso(horario.curso.id_curso);
            setIdDocente(horario.docente.id_docente);
            setIdSemestre(horario.semestre.id_semestre);
            setEstado(horario.estado);
            setModalidad(horario.modalidad);
          } else {
            setHoraInicio("");
            setHoraFin("");
            setDia("");
            setIdAula(0);
            setIdCurso(0);
            setIdDocente(0);
            setIdSemestre(0);
            setEstado("");
            setModalidad("");
          }
        } catch (error: any) {
          console.error(error);
          toast.error(
            error.message || "Error al cargar los detalles del horario"
          );
        } finally {
          setLoading(false);
        }
      };
      if (horarioId) fetchDetails();
    } else {
      setHoraInicio("");
      setHoraFin("");
      setDia("");
      setIdAula(0);
      setIdCurso(0);
      setIdDocente(0);
      setIdSemestre(0);
      setEstado("");
      setModalidad("");
    }
  }, [horarioId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (horarioId) {
        await updateHorario(
          horarioId,
          hora_inicio,
          hora_fin,
          dia,
          id_aula,
          id_curso,
          id_docente,
          id_semestre,
          estado,
          modalidad
        );
        toast.success("Horario actualizado correctamente");
      } else {
        await createHorario(
          hora_inicio,
          hora_fin,
          dia,
          id_aula,
          id_curso,
          id_docente,
          id_semestre,
          estado,
          modalidad
        );
        toast.success("Horario creado correctamente");
      }
      if (onSubmitSuccess) onSubmitSuccess();
      setHoraInicio("");
      setHoraFin("");
      setDia("");
      setIdAula(0);
      setIdCurso(0);
      setIdDocente(0);
      setIdSemestre(0);
      setEstado("");
      setModalidad("");
    } catch (error: any) {
      console.error(error);
      toast.error("Error al guardar el horario");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setHoraInicio("");
    setHoraFin("");
    setDia("");
    setIdAula(0);
    setIdCurso(0);
    setIdDocente(0);
    setIdSemestre(0);
    setEstado("");
    setModalidad("");
    if (onHorarioChange) onHorarioChange();
    if (onSubmitSuccess) onSubmitSuccess(); // Assuming this closes the modal
  };

  return {
    hora_inicio,
    hora_fin,
    dia,
    id_aula,
    id_curso,
    id_docente,
    id_semestre,
    estado,
    modalidad,
    aulas,
    cursos,
    docentes,
    semestres,
    loading,
    setHoraInicio,
    setHoraFin,
    setDia,
    setIdAula,
    setIdCurso,
    setIdDocente,
    setIdSemestre,
    setEstado,
    setModalidad,
    handleCancel,
    handleSubmit,
  };
};
