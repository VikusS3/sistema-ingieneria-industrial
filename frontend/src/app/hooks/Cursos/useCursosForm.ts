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
import { useQuery } from "@tanstack/react-query";
import { useCursos } from "./useCursos";

export const useCursosForm = (
  cursoId?: number,
  onCursoChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre, setNombre] = useState<string>("");
  const [ciclo, setCiclo] = useState<string>("");
  const [seccion, setSeccion] = useState<string>("");
  const [creditaje, setCreditaje] = useState<number>(0);
  const [id_programa, setIdPrograma] = useState<number>(0);
  const [id_delegado, setIdDelegado] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const { refetchCursos } = useCursos();

  // Carga de programas con useQuery
  const {
    data: programas = [] as Programa[],
    isLoading: loadingProgramas,
    error: errorProgramas,
  } = useQuery<Programa[]>({
    queryKey: ["programas"],
    queryFn: fetchProgramas,
  });

  // Carga de delegados activos con useQuery
  const {
    data: delegados = [] as Delegado[],
    isLoading: loadingDelegados,
    error: errorDelegados,
  } = useQuery<Delegado[]>({
    queryKey: ["delegadosActivos"],
    queryFn: fetchDelegadosActivos,
  });

  const resetForm = () => {
    setNombre("");
    setCiclo("");
    setSeccion("");
    setCreditaje(0);
    setIdPrograma(0);
    setIdDelegado(0);
  };

  // Cargar los datos del curso cuando cursoId cambia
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
        refetchCursos();
      } else {
        await createCurso(
          nombre,
          ciclo,
          seccion,
          creditaje,
          id_programa,
          id_delegado
        );
        refetchCursos();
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
    loading: loading || loadingProgramas || loadingDelegados,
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
    errorProgramas,
    errorDelegados,
  };
};
