import { useState } from "react";

type SetShouldFetch = React.Dispatch<React.SetStateAction<boolean>>;

const useModalMarcacion = (setShouldFetch: SetShouldFetch) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [itemId, setItemId] = useState<number | undefined>(undefined);
  const [semana, setSemana] = useState<number | null>(null);

  const handleChange = (id?: number, semana?: number | null) => {
    setItemId(id);
    setSemana(semana ?? null);
    setShouldFetch((prev) => !prev);
    setIsModalOpen(true);
  };

  const openModal = () => {
    setIsModalOpen(true);
    setItemId(undefined);
    setSemana(null);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setItemId(undefined);
    setSemana(null);
  };

  const onSubmitSuccess = () => {
    setShouldFetch((prev) => !prev);
    setIsModalOpen(false);
  };

  return {
    isModalOpen,
    handleChange,
    openModal,
    closeModal,
    onSubmitSuccess,
    itemId, // Puedes devolver el id si lo necesitas en el componente
    semana,
  };
};

export default useModalMarcacion;
