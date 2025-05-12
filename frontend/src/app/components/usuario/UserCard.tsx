/* eslint-disable @typescript-eslint/no-explicit-any */
// @/app/components/UserCard.tsx
"use client";
import { UserCardProps } from "@/src/app/types/Usuario";
import { Pencil, Trash2 } from "lucide-react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

const UserCard: React.FC<UserCardProps> = ({
  usuario,
  onUserChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    {
      field: "nombre",
      headerName: "NOMBRE",
      width: 150,
    },
    {
      field: "apellido",
      headerName: "APELLIDO",
      width: 150,
    },
    {
      field: "correo",
      headerName: "CORREO",
      width: 200,
    },
    {
      field: "dni",
      headerName: "DNI",
      width: 150,
    },
    {
      field: "estado",
      headerName: "ESTADO",
      width: 100,
    },
    {
      field: "rol",
      headerName: "ROL",
      width: 100,
    },
    {
      field: "actions",
      headerName: "ACCIONES",
      width: 150,
      renderCell: (params) => {
        const isDocente = params.row.rol === "docente";

        return (
          <div className="flex justify-center gap-2">
            <button
              onClick={() => !isDocente && onUserChange(params.row.id_usuario)}
              disabled={isDocente}
              className={`p-2 rounded transition duration-200 ${
                isDocente
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              <Pencil />
            </button>
            <button
              onClick={() => !isDocente && handleDelete(params.row.id_usuario)}
              disabled={isDocente}
              className={`px-3 py-2 rounded transition duration-200 ${
                isDocente
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-red-500 text-white hover:bg-red-600"
              }`}
            >
              <Trash2 />
            </button>
          </div>
        );
      },
    },
  ];

  const rows = usuario.map((usuario) => ({
    id: usuario.id_usuario,
    ...usuario,
  }));

  const getRowClassName = (params: any) =>
    params.row.estado === "activo" ? "active-row" : "inactive-row";

  return (
    <div style={{ height: 550, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 8, page: 0 } },
        }}
        sx={{
          "& .active-row": {
            backgroundColor: "#fdfdfd", // Verde para filas activas
          },
          "& .inactive-row": {
            backgroundColor: "#ffe0e0", // Rojo para filas inactivas
            "&:hover": {
              backgroundColor: "#ffe0e0", // Evita que el hover cambie el color
            },
          },
        }}
        pagination
        pageSizeOptions={[8, 12, 18, 24]}
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
        getRowClassName={getRowClassName}
      />
    </div>
  );
};

export default UserCard;
