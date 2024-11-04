// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const handleError = (error: any): Error => {
  if (error.response) {
    const { status, data } = error.response;
    // Si hay múltiples errores, puedes concatenarlos en un solo mensaje.
    const errorMessage =
      data.message ||
      (data.errors ? JSON.stringify(data.errors) : "Error desconocido");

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
