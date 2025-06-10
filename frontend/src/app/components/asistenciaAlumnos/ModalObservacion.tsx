export const ModalObservacion = ({
  isOpen,
  observacion,
  onChange,
  onClose,
  onSave,
}: {
  isOpen: boolean;
  observacion: string;
  onChange: (value: string) => void;
  onClose: () => void;
  onSave: () => void;
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
        <h2 className="text-lg font-bold mb-4">Observación</h2>
        <textarea
          value={observacion}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border p-2 rounded resize-none min-h-[120px]"
        />
        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="bg-gray-300 hover:bg-gray-400 text-sm px-4 py-2 rounded"
          >
            Cancelar
          </button>
          <button
            onClick={onSave}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};
