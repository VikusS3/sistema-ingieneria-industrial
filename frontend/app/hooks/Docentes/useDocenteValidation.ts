import { useState } from "react";

export const useDocenteValidation = () => {
  const [dniError, setDniError] = useState<string>("");
  const [telefonoError, setTelefonoError] = useState<string>("");

  const validateDni = (value: string) => {
    const dniPattern = /^\d{8}$/; // Asegúrate de que el DNI tenga 8 dígitos
    return dniPattern.test(value);
  };

  const validateTelefono = (value: string) => {
    const phonePattern = /^\d{9}$/; // Asegúrate de que el teléfono tenga 9 dígitos
    return phonePattern.test(value);
  };

  return {
    dniError,
    telefonoError,
    setDniError,
    setTelefonoError,
    validateDni,
    validateTelefono,
  };
};
