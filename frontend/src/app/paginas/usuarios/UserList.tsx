"use client";
import SearchBar from "@/src/app/components/ui/SearchBar";
import SkeletonUser from "@/src/app/components/skeletons/SkeletonUser";
import UserCard from "@/src/app/components/usuario/UserCard";
import { searchFieldsUsuarios } from "@/src/app/constants/searchFields";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { useUsuarios } from "@/src/app/hooks/Usuarios/useUser";

interface UserListProps {
  shouldRefresh: boolean;
  onUserChange: (id?: number) => void;
  isModalOpen: boolean;
}

export default function UserList({ onUserChange, isModalOpen }: UserListProps) {
  const { handleDelete, loading, usuarios, refetchUsuarios } = useUsuarios();

  const { setSearchField, setQuery, filteredData } = useFilter(
    usuarios,
    "nombre"
  );

  if (loading && !isModalOpen) {
    return <SkeletonUser />;
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Usuarios</h2>
      <SearchBar
        fields={searchFieldsUsuarios}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
        onClick={() => {
          refetchUsuarios();
        }}
      >
        Refrescar
      </button>
      <UserCard
        usuario={filteredData}
        onUserChange={onUserChange}
        handleDelete={handleDelete}
      />
    </div>
  );
}
