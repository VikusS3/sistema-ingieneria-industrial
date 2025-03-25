"use client";
import { useSeguimientoDocente } from "../../hooks/SeguimientoDocente/useSeguimientoDocente";
import SeguimientoDocenteForm from "./SeguimientoDocenteForm";
import SeguimientoDocenteList from "./SeguimientoDocenteList";

export default function SeguimientoDocente() {
  const {
    loading,
    error,
    seguimientos,
    addSeguimiento,
    editClase,
    deleteSeguimientoRegistro,
  } = useSeguimientoDocente();
  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Seguimiento de Docentes</h1>
      <SeguimientoDocenteForm
        addSeguimiento={addSeguimiento}
        loading={loading}
      />
      <SeguimientoDocenteList
        loading={loading}
        error={error}
        seguimientos={seguimientos}
        editClase={editClase}
        deleteSeguimientoRegistro={deleteSeguimientoRegistro}
      />
    </div>
  );
}
