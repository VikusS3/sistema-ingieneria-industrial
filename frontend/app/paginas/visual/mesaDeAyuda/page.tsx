"use client";

import { MesaAyudaForm } from "../../mesaDeAyuda/MesaAyudaForm";

export default function Page() {
  return (
    <div
      className="flex flex-col items-center p-5 bg-white shadow-lg min-h-screen"
      style={{
        backgroundImage: "url('/ingieneria-industrial.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-4xl p-5 rounded-lg bg-gray-50/85 shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-3 text-center">
          Mesa de Ayuda
        </h1>
        <p className="text-gray-600 text-center mb-5">
          Complete los campos a continuación para enviar una solicitud de ayuda.
        </p>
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
          className="w-full"
        />
      </div>
    </div>
  );
}
