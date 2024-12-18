"use client";
import DelegadoTableUser from "@/src/app/components/delegados/TableDelagadosUser";
import SearchBar from "@/src/app/components/SearchBar";
import SkeletonDelegadoList from "@/src/app/components/skeletons/SkeletonDelegadoList";
import { searchFieldDelegados } from "@/src/app/constants/searchFields";
import { useDelegadosForUser } from "@/src/app/hooks/Delegados/useDelegado";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { RefreshCcw } from "lucide-react";
import { useState } from "react";

interface DelegadoListUserProps {
  shouldRefresh: boolean;
  onDelegadoChange: (id?: number) => void;
}

export default function DelegadoListUser({
  shouldRefresh,
}: DelegadoListUserProps) {
  const [refreshKey, setRefreshKey] = useState(0);
  const { delegadosForUser, loading } = useDelegadosForUser(
    refreshKey > 0 || shouldRefresh
  );
  const { filteredData, setQuery, setSearchField } = useFilter(
    delegadosForUser,
    "nombre"
  );

  if (loading) {
    return <SkeletonDelegadoList />;
  }

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Lista de Delegados
      </h2>

      <div className="mb-4">
        <SearchBar
          fields={searchFieldDelegados}
          onSearch={(field, searchQuery) => {
            setSearchField(field);
            setQuery(searchQuery);
          }}
        />
      </div>

      <div className=" mb-4  ">
        <button
          onClick={handleRefresh}
          className="flex items-center px-4 py-2 gap-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200"
        >
          <RefreshCcw />
        </button>
      </div>

      <DelegadoTableUser
        delegados={filteredData}
        // currentPage={currentPage}
        // totalPages={totalPages}
        //handlePageChange={handlePageChange}
      />
    </div>
  );
}
