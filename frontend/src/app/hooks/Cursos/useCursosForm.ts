/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchCursoDetails,
  createCurso,
  updateCurso,
} from "@/src/app/services/cursosServices";
import { toast } from "sonner";
import { fetchProgramas } from "@/src/app/services/programasServices";
import { Programa } from "@/src/app/types";
import { fetchDelegadosActivos } from "@/src/app/services/delegadoServices";
import { Delegado } from "@/src/app/types";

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

  useEffect(() => {
    if (cursoId) {
      setLoading(true);
      const fetchDetails = async () => {
        try {
          if (cursoId) {
            const curso = await fetchCursoDetails(cursoId);
            setNombre(curso.nombre);
            setCiclo(curso.ciclo);
            setSeccion(curso.seccion);
            setCreditaje(curso.creditaje);
            setIdPrograma(curso.programa.id_programa);
            setIdDelegado(curso.delegado.id_delegado);
          } else {
            setNombre("");
            setCiclo("");
            setSeccion("");
            setCreditaje(0);
            setIdPrograma(0);
            setIdDelegado(0);
          }
        } catch (error: any) {
          console.error(error);
          toast.error(
            error.message || "Error al cargar los detalles del curso"
          );
        } finally {
          setLoading(false);
        }
      };
      if (cursoId) fetchDetails();
    }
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
        toast.success("Curso actualizado correctamente");
      } else {
        await createCurso(
          nombre,
          ciclo,
          seccion,
          creditaje,
          id_programa,
          id_delegado
        );
        toast.success("Curso creado correctamente");
      }
      if (onSubmitSuccess) onSubmitSuccess();
      setNombre("");
      setCiclo("");
      setSeccion("");
      setCreditaje(0);
      setIdPrograma(0);
      setIdDelegado(0);
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al guardar el curso");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setNombre("");
    setCiclo("");
    setSeccion("");
    setCreditaje(0);
    setIdPrograma(0);
    setIdDelegado(0);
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
