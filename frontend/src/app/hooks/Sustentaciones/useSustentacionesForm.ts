/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  createSustentacion,
  fetchSustentacionDetails,
  updateSustentacion,
} from "@/src/app/services/sustentacionesServices";
import { toast } from "sonner";
import { fetchDocentesActivos } from "@/src/app/services/docenteService";
import { Docente } from "@/src/app/types/Docente";
import { handleFetchError } from "@/src/app/utils/errorHandler";
import { useSustentaciones } from "./useSustentaciones";

export const useSustentacionesForm = (
  sustentacionId?: number,
  onSustentacionChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre_sustentador, setNombreSustentador] = useState("");
  const [grado_sustentar, setGradoSustentar] = useState("");
  const [mencion, setMencion] = useState("");
  const [nombre_tesis, setNombreTesis] = useState("");
  const [jurado_presidente, setJuradoPresidente] = useState(0);
  const [jurado_examinador_1, setJuradoExaminador1] = useState(0);
  const [jurado_examinador_2, setJuradoExaminador2] = useState(0);
  const [asesor, setAsesor] = useState(0);
  const [dia, setDia] = useState("");
  const [hora, setHora] = useState("");
  const [lugar, setLugar] = useState("");
  const [estado, setEstado] = useState("");
  const [docentes, setDocentes] = useState<Docente[]>([]);
  const [loading, setLoading] = useState(false);

  const { refetchSustentaciones } = useSustentaciones();

  const resetForm = () => {
    setNombreSustentador("");
    setGradoSustentar("");
    setMencion("");
    setNombreTesis("");
    setJuradoPresidente(0);
    setJuradoExaminador1(0);
    setJuradoExaminador2(0);
    setAsesor(0);
    setDia("");
    setHora("");
    setLugar("");
    setEstado("");
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const docentesData = await fetchDocentesActivos();
        setDocentes(docentesData);
      } catch (error) {
        console.error(error);
        toast.error("Error al cargar los datos");
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!sustentacionId) {
      resetForm();
      return;
    }

    const fetchData = async () => {
      try {
        const sustentacion = await fetchSustentacionDetails(sustentacionId);
        setNombreSustentador(sustentacion.nombre_sustentador);
        setGradoSustentar(sustentacion.grado_sustentar);
        setMencion(sustentacion.mencion);
        setNombreTesis(sustentacion.nombre_tesis);
        setJuradoPresidente(sustentacion.jurado_presidente.id_docente);
        setJuradoExaminador1(sustentacion.jurado_examinador_1.id_docente);
        setJuradoExaminador2(sustentacion.jurado_examinador_2.id_docente);
        setAsesor(sustentacion.asesor.id_docente);
        setDia(sustentacion.dia);
        setHora(sustentacion.hora);
        setLugar(sustentacion.lugar);
        setEstado(sustentacion.estado);
      } catch (error: any) {
        handleFetchError(error);
      }
    };

    fetchData();
  }, [sustentacionId]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (sustentacionId) {
        await updateSustentacion(
          sustentacionId,
          nombre_sustentador,
          grado_sustentar,
          mencion,
          nombre_tesis,
          jurado_presidente,
          jurado_examinador_1,
          jurado_examinador_2,
          asesor,
          dia,
          hora,
          lugar,
          estado
        );
        refetchSustentaciones();
      } else {
        await createSustentacion(
          nombre_sustentador,
          grado_sustentar,
          mencion,
          nombre_tesis,
          jurado_presidente,
          jurado_examinador_1,
          jurado_examinador_2,
          asesor,
          dia,
          hora,
          lugar,
          estado
        );
        refetchSustentaciones();
      }
      toast.success(
        `La sustentación ${
          sustentacionId ? "se ha actualizado" : "se ha creado"
        }`
      );
      resetForm();
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Ha ocurrido un error"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
    if (onSustentacionChange) {
      onSustentacionChange();
    }
    if (onSubmitSuccess) {
      onSubmitSuccess();
    }
  };

  return {
    nombre_sustentador,
    setNombreSustentador,
    grado_sustentar,
    setGradoSustentar,
    mencion,
    setMencion,
    nombre_tesis,
    setNombreTesis,
    jurado_presidente,
    setJuradoPresidente,
    jurado_examinador_1,
    setJuradoExaminador1,
    jurado_examinador_2,
    setJuradoExaminador2,
    asesor,
    setAsesor,
    dia,
    setDia,
    hora,
    setHora,
    lugar,
    setLugar,
    estado,
    setEstado,
    docentes,
    loading,
    handleSubmit,
    handleCancel,
  };
};
