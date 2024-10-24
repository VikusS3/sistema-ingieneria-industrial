// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const handleError = (error: any): Error => {
  if (error.response) {
    console.error(
      `Error ${error.response.status}: ${error.response.data.message}`
    );
    return new Error(
      `Error ${error.response.status}: ${error.response.data.message}`
    );
  } else if (error.request) {
    console.error("No se pudo conectar con el servidor");
    return new Error("No se pudo conectar con el servidor");
  } else {
    console.error(`Error: ${error.message}`);
    return new Error(`Error: ${error.message}`);
  }
};
