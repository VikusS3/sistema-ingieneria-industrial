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

const getErrorMessage = (data: any): string => {
  if (!data) return "Error desconocido";
  if (data.error) return data.error;
  if (data.errors)
    return Array.isArray(data.errors)
      ? data.errors.join(", ")
      : JSON.stringify(data.errors);
  if (data.message) return data.message;
  return "Error desconocido";
};

export const handleError = (error: any): Error => {
  if (error.response) {
    const { status, data } = error.response;
    const errorMessage = getErrorMessage(data);

    console.error(`Error ${status}: ${errorMessage}`);

    switch (status) {
      case 409:
        alert(errorMessage);
        return new Error(`Conflicto: ${errorMessage}`);
      case 429:
        alert(errorMessage);
        return new Error(`Demasiadas solicitudes: ${errorMessage}`);
      default:
        return new Error(`Error ${status}: ${errorMessage}`);
    }
  }

  if (error.request) {
    console.error("No se pudo conectar con el servidor");
    return new Error("No se pudo conectar con el servidor");
  }

  console.error(`Error: ${error.message}`);
  return new Error(`Error: ${error.message}`);
};
