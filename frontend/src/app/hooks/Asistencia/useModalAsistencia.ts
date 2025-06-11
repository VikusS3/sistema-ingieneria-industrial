"use client";
import { useState } from "react";
import { useAttendance } from "./useAttendance";

export const useModalAsistencia = (idHorario: string) => {
  const { setAsistencias } = useAttendance(idHorario);
  const [modalData, setModalData] = useState<{
    alumnoIndex: number;
    semanaIndex: number;
    observacion: string;
  } | null>(null);

  const handleSaveObservacion = () => {
    if (modalData) {
      const { alumnoIndex, semanaIndex, observacion } = modalData;
      setAsistencias((prev) => {
        const copia = [...prev];
        copia[alumnoIndex].asistencias[semanaIndex].observacion = observacion;
        return copia;
      });
      setModalData(null); // Cierra el modal
    }
  };

  return {
    modalData,
    setModalData,
    handleSaveObservacion,
  };
};
