interface ModalCalendarProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const ModalCalendar = ({
  isOpen,
  onClose,
  title,
  children,
}: ModalCalendarProps) => {
  if (!isOpen) {
    return null;
  }
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
      <div className="bg-white p-5 rounded-lg max-w-lg w-full">
        <h2 className="text-lg font-bold mb-4 text-black">{title}</h2>
        {children}
        <button
          className="mt-4 bg-blue-500 text-white p-2 rounded"
          onClick={onClose}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};
