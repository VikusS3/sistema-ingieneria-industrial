"use client";
import FormularioTable from "@/src/app/components/formularios/TableFormularios";
import { useFormularios } from "@/src/app/hooks/Formularios/useFormulario";

interface FormularioListProps {
  shouldRefresh: boolean;
  onFormularioChange: (id?: number) => void;
}

export default function FormularioList({
  shouldRefresh,
  onFormularioChange,
}: FormularioListProps) {
  const { formularios, loading, handleDelete } = useFormularios(shouldRefresh);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Formularios</h2>
      <FormularioTable
        formularios={formularios}
        onFormularioChange={onFormularioChange}
        handleDelete={handleDelete}
      />
    </div>
  );
}
