import { MesaDeAyuda } from "../types";

export const ModalMesaDeAyuda = ({
  isOpen,
  onClose,
  data,
}: {
  isOpen: boolean;
  onClose: () => void;
  data: Partial<MesaDeAyuda>;
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-5 shadow-lg w-full max-w-md">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Resumen de la Solicitud
        </h2>
        <div className="space-y-2">
          <p>
            <strong>Nombre:</strong> {data.nombres_apellidos}
          </p>
          <p>
            <strong>Correo:</strong> {data.correo}
          </p>
          <p>
            <strong>Número de Celular:</strong> {data.numero_celular}
          </p>
          <p>
            <strong>Tipo de Usuario:</strong> {data.tipo_usuario}
          </p>
          <p>
            <strong>Tema:</strong> {data.tema}
          </p>
          <p>
            <strong>Descripción:</strong> {data.descripcion}
          </p>
          <p>
            <strong>Prioridad:</strong> {data.prioridad}
          </p>
        </div>
        <button
          onClick={onClose}
          className="mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};
