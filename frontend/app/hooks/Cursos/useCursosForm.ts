import { useEffect, useState } from "react";
import {
  fetchCursoDetails,
  createCurso,
  updateCurso,
} from "@/app/services/cursosServices";
import { toast } from "sonner";
import { fetchProgramas } from "@/app/services/programasServices";
import { Programa } from "@/app/types";
import { fetchDelegados } from "@/app/services/delegadoServices";
import { Delegado } from "@/app/types";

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

  // Fetch programas y delegados data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [programasData, delegadosData] = await Promise.all([
          fetchProgramas(),
          fetchDelegados(),
        ]);
        setProgramas(programasData);
        setDelegados(delegadosData);
      } catch (error) {
        console.error(error);
        toast.error("Error al cargar los datos");
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (cursoId) {
      const fetchDetails = async () => {
        try {
          const curso = await fetchCursoDetails(cursoId);
          setNombre(curso.nombre);
          setCiclo(curso.ciclo);
          setSeccion(curso.seccion);
          setCreditaje(curso.creditaje);
          setIdPrograma(curso.programa.id_programa);
          setIdDelegado(curso.delegado.id_delegado);
        } catch (error) {
          console.error(error);
          toast.error("Error al cargar los detalles del curso");
        }
      };
      fetchDetails();
    } else {
      setNombre("");
      setCiclo("");
      setSeccion("");
      setCreditaje(0);

      setIdPrograma(0);
      setIdDelegado(0);
    }
  }, [cursoId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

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
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar el curso");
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
  };

  return {
    nombre,
    ciclo,
    seccion,
    creditaje,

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
