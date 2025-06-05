import React, { useState } from "react";
import { downloadExcel } from "../../lib/axiosConfig";
interface Props {
  idHorario: number;
}

const DescargarExcelNotas: React.FC<Props> = ({ idHorario }) => {
  const [loading, setLoading] = useState(false);

  const descargarExcel = async () => {
    setLoading(true);
    try {
      await downloadExcel(`exportar/notas/${idHorario}`);
    } catch (error) {
      console.error(error);
      alert("No se pudo descargar el archivo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={descargarExcel} disabled={loading}>
      {loading ? "Descargando..." : "Descargar Notas Excel"}
    </button>
  );
};

export default DescargarExcelNotas;
