/* eslint-disable @typescript-eslint/no-explicit-any */

import { toast } from "sonner";

export const handleFetchError = (error: unknown) => {
  console.error(error);
  toast.error(
    error instanceof Error
      ? error.message
      : "Error al cargar los detalles del aula"
  );
};

export const handleError = (error: any): Error => {
  if (error.response) {
    const { status, data } = error.response;

    let errorMessage = "Error desconocido";
    if (data.error) {
      errorMessage = data.error; // Captura el mensaje de error del backend si está presente
    } else if (data.errors) {
      errorMessage = Array.isArray(data.errors)
        ? data.errors.join(", ")
        : JSON.stringify(data.errors);
    } else if (data.message) {
      errorMessage = data.message;
    }

    // Manejo de errores específicos por código de estado
    if (status === 409) {
      console.error("Conflicto:", errorMessage);
      alert(errorMessage);
      return new Error(`Conflicto: ${errorMessage}`);
    }

    if (status === 429) {
      console.error("Demasiadas solicitudes:", errorMessage);
      alert(errorMessage);
      return new Error(`Demasiadas solicitudes: ${errorMessage}`);
    }

    console.error(`Error ${status}:`, errorMessage);
    return new Error(`Error ${status}: ${errorMessage}`);
  } else if (error.request) {
    console.error("No se pudo conectar con el servidor");
    return new Error("No se pudo conectar con el servidor");
  } else {
    console.error(`Error: ${error.message}`);
    return new Error(`Error: ${error.message}`);
  }
};
