import { BackButton } from "../Buttons/BackButton";
import { AlertCircle } from "lucide-react";

export const WhitoutAlumnos = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center px-4 text-center">
      <div className="max-w-md bg-white shadow-md rounded-lg p-6">
        <div className="mb-6">
          <BackButton
            href="/paginas/dashboard/docente"
            title="Volver al panel"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-white font-medium rounded-lg px-4 py-2.5 transition-all shadow-sm"
          />
        </div>
        <AlertCircle
          className="w-12 h-12 text-yellow-500 mx-auto mb-4"
          aria-hidden="true"
        />
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          No hay alumnos registrados
        </h2>
        <p className="text-sm text-gray-500">
          Verifique que ha seleccionado correctamente el semestre y el curso.
          <br />
          Si el problema persiste, contacte al administrador del sistema.
        </p>
      </div>
    </div>
  );
};
