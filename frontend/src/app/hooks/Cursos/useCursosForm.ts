/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchCursoDetails,
  createCurso,
  updateCurso,
} from "@/src/app/services/cursosServices";
import { toast } from "sonner";
import { fetchProgramas } from "@/src/app/services/programasServices";
import { Programa } from "@/src/app/types/Programa";
import { fetchDelegadosActivos } from "@/src/app/services/delegadoServices";
import { Delegado } from "@/src/app/types/Delegado";
import { handleFetchError } from "@/src/app/utils/errorHandler";
import { useCursos } from "./useCursos";

export const useCursosForm = (
  cursoId?: number,
  onCursoChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre, setNombre] = useState("");
  const [ciclo, setCiclo] = useState("");
  const [seccion, setSeccion] = useState("");
  const [creditaje, setCreditaje] = useState(0);
  const [id_programa, setIdPrograma] = useState(0);
  const [id_delegado, setIdDelegado] = useState(0);
  const [programas, setProgramas] = useState<Programa[]>([]);
  const [delegados, setDelegados] = useState<Delegado[]>([]);
  const [loading, setLoading] = useState(false);

  const { refetchCursos } = useCursos();

  // Fetch programas y delegados data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [programasData, delegadosData] = await Promise.all([
          fetchProgramas(),
          fetchDelegadosActivos(),
        ]);
        setProgramas(programasData);
        setDelegados(delegadosData);
      } catch (error: any) {
        console.error(error);
        toast.error(error.message || "Error al cargar los datos");
      }
    };

    fetchData();
  }, []);

  const resetForm = () => {
    setNombre("");
    setCiclo("");
    setSeccion("");
    setCreditaje(0);
    setIdPrograma(0);
    setIdDelegado(0);
  };

  useEffect(() => {
    if (!cursoId) {
      resetForm();
      return;
    }

    const fetchDetails = async () => {
      setLoading(true);
      try {
        const curso = await fetchCursoDetails(cursoId);
        setNombre(curso.nombre);
        setCiclo(curso.ciclo);
        setSeccion(curso.seccion);
        setCreditaje(curso.creditaje);
        setIdPrograma(curso.programa.id_programa);
        setIdDelegado(curso.delegado.id_delegado);
      } catch (error) {
        handleFetchError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [cursoId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (cursoId) {
        await updateCurso(
          cursoId,
          nombre,
          ciclo,
          seccion,
          creditaje,
          id_programa,
          id_delegado
        );
        refetchCursos(); // Refrescar la lista de cursos después de actualizar
      } else {
        await createCurso(
          nombre,
          ciclo,
          seccion,
          creditaje,
          id_programa,
          id_delegado
        );
        refetchCursos(); // Refrescar la lista de cursos después de crear
      }
      toast.success(
        `Curso ${cursoId ? "actualizado" : "creado"} correctamente`
      );
      resetForm();
      if (onSubmitSuccess) onSubmitSuccess();
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Error al guardar el curso"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
    if (onCursoChange) onCursoChange();
    if (onSubmitSuccess) onSubmitSuccess();
  };

  return {
    nombre,
    ciclo,
    seccion,
    creditaje,
    loading,
    id_programa,
    id_delegado,
    programas,
    delegados,
    setNombre,
    setCiclo,
    setSeccion,
    setCreditaje,
    handleCancel,
    setIdPrograma,
    setIdDelegado,
    handleSubmit,
  };
};
