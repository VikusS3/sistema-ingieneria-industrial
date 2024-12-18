import { useState } from "react";

type SetShouldFetch = React.Dispatch<React.SetStateAction<boolean>>;

const useModal = (setShouldFetch: SetShouldFetch) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [itemId, setItemId] = useState<number | undefined>(undefined);

  const handleChange = (id?: number) => {
    setItemId(id);
    setShouldFetch((prev) => !prev);
    setIsModalOpen(true);
  };

  const openModal = () => {
    setIsModalOpen(true);
    setItemId(undefined);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setItemId(undefined);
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
  };
};

export default useModal;
