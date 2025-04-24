// frontend/app/hooks/useSilabusForm.ts
import { useEffect, useState } from "react";
import {
  createSilabus,
  fetchSilabusDetails,
  updateSilabus,
  updateSilabusPdf,
} from "@/src/app/services/silabusServices";
import { toast } from "sonner";
import { fetchCursosAll } from "@/src/app/services/cursosServices";
import { Curso } from "@/src/app/types/Curso";
import { fetchDocentesActivos } from "@/src/app/services/docenteService";
import { Docente } from "@/src/app/types/Docente";
import { fetchProgramas } from "@/src/app/services/programasServices";
import { Programa } from "@/src/app/types/Programa";
import { fetchSemestres } from "@/src/app/services/semestreServices";
import { Semestre } from "@/src/app/types/Semestre";
import { useSilabus } from "./useSilabus";

export const useSilabusForm = (
  silabusId?: number,
  onSilabusChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [id_docente, setIdDocente] = useState(0);
  const [id_semestre, setIdSemestre] = useState(0);
  const [id_programa, setIdPrograma] = useState(0);
  const [id_curso, setIdCurso] = useState(0);
  const [pdf, setPdf] = useState<File | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [entregado, setEntregado] = useState(0);

  const [docentes, setDocentes] = useState<Docente[]>([]);
  const [semestres, setSemestres] = useState<Semestre[]>([]);
  const [programas, setProgramas] = useState<Programa[]>([]);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(false);

  const { refetchSilabus } = useSilabus();

  const resetForm = () => {
    setIdDocente(0);
    setIdSemestre(0);
    setIdPrograma(0);
    setIdCurso(0);
    setPdf(null);
    setEntregado(0);
  };

  // Fetch docentes, semestres, programas and cursos data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [docentesData, semestresData, programasData, cursosData] =
          await Promise.all([
            fetchDocentesActivos(),
            fetchSemestres(),
            fetchProgramas(),
            fetchCursosAll(),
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
    if (!silabusId) return;

    setLoading(true);
    const fetchDetails = async () => {
      try {
        const {
          id_docente,
          id_semestre,
          id_programa,
          id_curso,
          pdf_url,
          entregado,
        } = await fetchSilabusDetails(silabusId);
        setIdDocente(id_docente);
        setIdSemestre(id_semestre);
        setIdPrograma(id_programa);
        setIdCurso(id_curso);
        setPdfUrl(pdf_url ?? null);
        setEntregado(entregado ? 1 : 0);
      } catch (error) {
        console.error(error);
        toast.error("Error al cargar los datos del silabus");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [silabusId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("id_docente", id_docente.toString());
    formData.append("id_semestre", id_semestre.toString());
    formData.append("id_programa", id_programa.toString());
    formData.append("id_curso", id_curso.toString());
    formData.append("entregado", entregado ? "1" : "0");

    if (pdf) {
      formData.append("pdf", pdf as Blob);
    }

    try {
      setLoading(true);
      if (silabusId) {
        await updateSilabus(silabusId, formData);
        refetchSilabus();
        if (pdf) {
          await updateSilabusPdf(silabusId, formData);
          refetchSilabus();
        }
      } else {
        await createSilabus(formData);
        refetchSilabus();
      }
      toast.success("Silabus guardado correctamente");
      if (onSubmitSuccess) onSubmitSuccess();
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar el silabus");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
    onSilabusChange?.();
    if (onSubmitSuccess) onSubmitSuccess();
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
    pdfUrl,
    setIdDocente,
    setIdSemestre,
    setIdPrograma,
    setIdCurso,
    setPdf,
    handleCancel,
    setEntregado,
    handleSubmit,
  };
};
