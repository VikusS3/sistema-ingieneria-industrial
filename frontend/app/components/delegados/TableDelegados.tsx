import { DelegadoTableProps } from "@/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { Pencil, ShieldBan } from "lucide-react";

const DelegadoTable: React.FC<DelegadoTableProps> = ({
  delegados,
  handleDelete,
  onDelegadoChange,
}) => {
  const columns: GridColDef[] = [
    { field: "nombre", headerName: "NOMBRES", flex: 1 },
    { field: "dni", headerName: "DNI", flex: 1 },
    { field: "telefono", headerName: "TELÉFONO", flex: 1 },
    { field: "semestre", headerName: "SEMESTRE", flex: 1 },
    { field: "email", headerName: "EMAIL", flex: 1 },
    {
      field: "acciones",
      headerName: "ACCIONES",
      flex: 1,
      renderCell: (params) => (
        <div className="flex space-x-2 justify-center items-center">
          <button
            className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
            onClick={() => onDelegadoChange(params.row.id)}
          >
            <Pencil size={20} />
          </button>
          <button
            className={`px-3 py-2 rounded ${
              params.row.estado === "activo"
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-gray-400 text-gray-200 cursor-not-allowed"
            }`}
            onClick={() =>
              params.row.estado === "activo" && handleDelete(params.row.id)
            }
            disabled={params.row.estado !== "activo"}
          >
            <ShieldBan size={20} />
          </button>
        </div>
      ),
    },
  ];

  const rows = delegados.map((delegado) => ({
    id: delegado.id_delegado,
    ...delegado,
  }));

  return (
    <div style={{ height: 500, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 6, page: 0 } },
        }}
        getRowClassName={(params) =>
          params.row.estado === "activo" ? "active-row" : "inactive-row"
        }
        sx={{
          "& .active-row": { backgroundColor: "#e0f7fa" },
          "& .inactive-row": { backgroundColor: "#ffebee" },
          "& .MuiDataGrid-columnHeaders": { backgroundColor: "#e0e0e0" },
          "& .MuiDataGrid-footerContainer": { backgroundColor: "#e0e0e0" },
        }}
        pageSizeOptions={[6, 12, 18, 24]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};

export default DelegadoTable;
