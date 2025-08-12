/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";
import { downloadExcel } from "../../lib/axiosConfig";
import { DownloadIcon } from "lucide-react";
import { toast } from "sonner";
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
      toast.error("No se pudo descargar el archivo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      className="inline-flex items-center justify-center bg-orange-600 text-white font-medium rounded-md px-5 py-2.5 hover:bg-orange-700 transition-all shadow hover:shadow-md"
      onClick={descargarExcel}
      disabled={loading}
    >
      <DownloadIcon className="w-4 h-4 mr-2" />
      {loading ? "Descargando..." : "Descargar Notas Excel"}
    </button>
  );
};

export default DescargarExcelNotas;
