"use client";
import { MesaAyudaForm } from "../../mesaDeAyuda/MesaAyudaForm";

export default function Page() {
  return (
    <div>
      <h1>Mesa de Ayuda</h1>
      <MesaAyudaForm
        editableFields={[
          "nombresApellidos",
          "correo",
          "numeroCelular",
          "tipoUsuario",
          "tema",
          "descripcion",
          "prioridad",
        ]}
      />
    </div>
  );
}
