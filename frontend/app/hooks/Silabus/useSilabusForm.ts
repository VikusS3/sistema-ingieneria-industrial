import { useEffect, useState } from "react";
import {
  createSilabus,
  fetchSilabusDetails,
  updateSilabus,
} from "@/app/services/silabusServices";
import { toast } from "sonner";
import { fetchCursos } from "@/app/services/cursosServices";
import { Curso } from "@/app/types";
import { fetchDocentesActivos } from "@/app/services/docenteService";
import { Docente } from "@/app/types";
import { fetchProgramas } from "@/app/services/programasServices";
import { Programa } from "@/app/types";
import { fetchSemestres } from "@/app/services/semestreServices";
import { Semestre } from "@/app/types";

export const useSilabusForm = (
  silabusId?: number,
  onSilabusChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [id_docente, setIdDocente] = useState(0);
  const [id_semestre, setIdSemestre] = useState(0);
  const [id_programa, setIdPrograma] = useState(0);
  const [id_curso, setIdCurso] = useState(0);
  const [pdf, setPdf] = useState("");
  const [entregado, setEntregado] = useState(false);

  const [docentes, setDocentes] = useState<Docente[]>([]);
  const [semestres, setSemestres] = useState<Semestre[]>([]);
  const [programas, setProgramas] = useState<Programa[]>([]);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch docentes, semestres, programas and cursos data

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [docentesData, semestresData, programasData, cursosData] =
          await Promise.all([
            fetchDocentesActivos(),
            fetchSemestres(),
            fetchProgramas(),
            fetchCursos(),
          ]);
        setDocentes(docentesData);
        setSemestres(semestresData);
        setProgramas(programasData);
        setCursos(cursosData);
      } catch (error) {
        console.error(error);
        toast.error("Error al cargar los datos");
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (silabusId) {
      const fetchDetails = async () => {
        try {
          if (silabusId) {
            const silabusData = await fetchSilabusDetails(silabusId);
            setIdDocente(silabusData.docente.id_docente);
            setIdSemestre(silabusData.semestre.id_semestre);
            setIdPrograma(silabusData.programa.id_programa);
            setIdCurso(silabusData.curso.id_curso);
            setPdf(silabusData.pdf);
            setEntregado(silabusData.entregado);
          }
        } catch (error) {
          console.error(error);
          toast.error("Error al cargar los datos del silabus");
        }
      };

      fetchDetails();
    }
  }, [silabusId]);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      if (silabusId) {
        await updateSilabus(
          silabusId,
          id_docente,
          id_semestre,
          id_programa,
          id_curso,
          pdf,
          entregado
        );
      } else {
        await createSilabus(
          id_docente,
          id_semestre,
          id_programa,
          id_curso,
          pdf,
          entregado
        );
      }
      toast.success("Silabus guardado correctamente");
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
      if (onSilabusChange) {
        onSilabusChange(silabusId);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar el silabus");
    } finally {
      setLoading(false);
    }
  };

  return {
    id_docente,
    id_semestre,
    id_programa,
    id_curso,
    pdf,
    entregado,
    docentes,
    semestres,
    programas,
    cursos,
    loading,
    setIdDocente,
    setIdSemestre,
    setIdPrograma,
    setIdCurso,
    setPdf,
    setEntregado,
    handleSubmit,
  };
};
