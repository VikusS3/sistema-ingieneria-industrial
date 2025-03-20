"use client";

import { MesaAyudaForm } from "../../mesaDeAyuda/MesaAyudaForm";

export default function Page() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen p-5 bg-gradient-to-br from-blue-50 via-white to-blue-100"
      style={{
        backgroundImage: "url('/ingieneria-industrial.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backdropFilter: "blur(2px)",
      }}
    >
      <div className="w-full max-w-4xl p-8 rounded-3xl bg-white/90 shadow-2xl border border-gray-200">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4 text-center leading-tight">
          Mesa de Ayuda
        </h1>
        <p className="text-lg text-gray-600 text-center mb-6">
          Complete los siguientes campos para enviar su solicitud de atención.
        </p>

        <div className="flex items-center justify-center mb-6">
          <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
        </div>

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
          className="w-full space-y-4"
        />
      </div>
    </div>
  );
}
