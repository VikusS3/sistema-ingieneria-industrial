"use client";
import SearchBar from "@/app/components/SearchBar";
import SkeletonUser from "@/app/components/skeletons/SkeletonUser";
import UserCard from "@/app/components/usuario/UserCard";
import { searchFieldsUsuarios } from "@/app/constants/searchFields";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { useUsuarios } from "@/app/hooks/Usuarios/useUser";

interface UserListProps {
  shouldRefresh: boolean;
  onUserChange: (id?: number) => void;
  isModalOpen: boolean;
}

export default function UserList({
  shouldRefresh,
  onUserChange,
  isModalOpen,
}: UserListProps) {
  const { handleDelete, loading, usuarios } = useUsuarios(
    shouldRefresh,
    onUserChange
  );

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
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-6   gap-10 justify-center items-center">
        {filteredData.map((usuario) => (
          <li key={usuario.id_usuario} className="p-4  mb-2">
            <UserCard
              usuario={usuario}
              onUserChange={onUserChange}
              handleDelete={handleDelete}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
