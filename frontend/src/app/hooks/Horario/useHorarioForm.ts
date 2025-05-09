/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchHorarioDetails,
  createHorario,
  updateHorario,
} from "@/src/app/services/horarioServices";
import { toast } from "sonner";
import { fetchAulas } from "@/src/app/services/aulaServices";
import { Aula } from "@/src/app/types/Aula";
import { fetchCursosAll } from "@/src/app/services/cursosServices";
import { Curso } from "@/src/app/types/Curso";
import { fetchDocentesActivos } from "@/src/app/services/docenteService";
import { Docente } from "@/src/app/types/Docente";
import { fetchSemestres } from "@/src/app/services/semestreServices";
import { Semestre } from "@/src/app/types/Semestre";
import { useQuery } from "@tanstack/react-query";
import { handleFetchError } from "@/src/app/utils/errorHandler";
import { useHorarios } from "./useHorario";

export const useHorarioForm = (
  horarioId?: number,
  onHorarioChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [hora_inicio, setHoraInicio] = useState("");
  const [hora_fin, setHoraFin] = useState("");
  const [link_meet, setLinkMeet] = useState("");
  const [dia, setDia] = useState("");
  const [id_aula, setIdAula] = useState<number | null>(null);
  const [id_curso, setIdCurso] = useState(0);
  const [id_docente, setIdDocente] = useState(0);
  const [id_semestre, setIdSemestre] = useState(0);
  const [estado, setEstado] = useState("");
  const [modalidad, setModalidad] = useState("");
  const [loading, setLoading] = useState(false);

  const { refetchHorarios } = useHorarios();

  const resetForm = () => {
    setHoraInicio("");
    setHoraFin("");
    setDia("");
    setIdAula(0 || null);
    setIdCurso(0);
    setIdDocente(0);
    setIdSemestre(0);
    setEstado("");
    setModalidad("");
  };

  // cargar los datos correspondientes usando useQuery
  const {
    data: aulas = [] as Aula[],
    isLoading: loadingAulas,
    error: errorAulas,
  } = useQuery<Aula[]>({
    queryKey: ["aulas"],
    queryFn: fetchAulas,
  });

  const {
    data: cursos = [] as Curso[],
    isLoading: loadingCursos,
    error: errorCursos,
  } = useQuery<Curso[]>({
    queryKey: ["cursos"],
    queryFn: fetchCursosAll,
  });

  const {
    data: docentes = [] as Docente[],
    isLoading: loadingDocentes,
    error: errorDocentes,
  } = useQuery<Docente[]>({
    queryKey: ["docentes"],
    queryFn: fetchDocentesActivos,
  });

  const {
    data: semestres = [] as Semestre[],
    isLoading: loadingSemestres,
    error: errorSemestres,
  } = useQuery<Semestre[]>({
    queryKey: ["semestres"],
    queryFn: fetchSemestres,
  });

  useEffect(() => {
    if (!horarioId) {
      resetForm();
      return;
    }

    const fetchDetails = async () => {
      setLoading(true);
      try {
        const horario = await fetchHorarioDetails(horarioId);
        setHoraInicio(horario.hora_inicio);
        setHoraFin(horario.hora_fin);
        setLinkMeet(horario.link_meet);
        setDia(horario.dia);
        setIdAula(horario.aula?.id_aula || null);
        setIdCurso(horario.curso.id_curso);
        setIdDocente(horario.docente.id_docente);
        setIdSemestre(horario.semestre.id_semestre);
        setEstado(horario.estado);
        setModalidad(horario.modalidad);
      } catch (error) {
        handleFetchError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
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
          link_meet,
          dia,
          id_aula,
          id_curso,
          id_docente,
          id_semestre,
          estado,
          modalidad
        );
        refetchHorarios();
      } else {
        await createHorario(
          hora_inicio,
          hora_fin,
          link_meet,
          dia,
          id_aula,
          id_curso,
          id_docente,
          id_semestre,
          estado,
          modalidad
        );
        refetchHorarios();
      }
      toast.success(
        `Horario ${horarioId ? "actualizado" : "creado"} correctamente`
      );
      resetForm();
      if (onSubmitSuccess) onSubmitSuccess();
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Error al guardar el horario"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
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
    link_meet,
    loading:
      loading ||
      loadingAulas ||
      loadingCursos ||
      loadingDocentes ||
      loadingSemestres,
    errorAulas,
    errorCursos,
    errorDocentes,
    errorSemestres,
    setHoraInicio,
    setHoraFin,
    setDia,
    setIdAula,
    setIdCurso,
    setIdDocente,
    setLinkMeet,
    setIdSemestre,
    setEstado,
    setModalidad,
    handleCancel,
    handleSubmit,
  };
};
