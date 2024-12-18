"use client";
import { useState } from "react";
import UserList from "./UserList";
import UserForm from "./UserForm";
import { BackToDashboard } from "@/src/app/components/BackToDashboard";
import Modal from "@/src/app/components/Modal";
import useModal from "@/src/app/hooks/Modal/useModal";
import AuthGuard from "@/src/app/components/AuthGuard";

export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);

  const {
    closeModal,
    handleChange: handleUsuarioChange,
    isModalOpen,
    itemId: usuarioId,
    onSubmitSuccess,
    openModal,
  } = useModal(setShouldFetch);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="w-full max-w-6xl mx-auto">
          <div className="mb-6">
            <BackToDashboard />
          </div>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Gestión de Usuarios</h1>
            <button
              onClick={openModal}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Agregar Usuario
            </button>
          </div>
          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Agregar/Editar Curso"
          >
            <UserForm
              userId={usuarioId}
              onUserChange={handleUsuarioChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <div className="flex flex-col gap-4">
            <UserList
              shouldRefresh={shouldFetch}
              onUserChange={handleUsuarioChange}
              isModalOpen={isModalOpen}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
