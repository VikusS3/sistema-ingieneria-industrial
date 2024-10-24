/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";

export const useError = () => {
  const [error, setError] = useState<Error | null>(null);

  const handleError = (error: any) => {
    if (error.response) {
      console.error(`Error: ${error.response.data.message}`);
      setError(new Error(error.response.data.message));
    } else if (error.request) {
      console.error("No se pudo conectar con el servidor");
      setError(new Error("No se pudo conectar con el servidor"));
    } else {
      console.error(`Error: ${error.message}`);
      setError(new Error(`Error: ${error.message}`));
    }
  };

  return { error, handleError };
};
