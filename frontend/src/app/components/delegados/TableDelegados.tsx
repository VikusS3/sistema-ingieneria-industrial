import { DelegadoTableProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { Pencil, ShieldBan } from "lucide-react";
import { createColumn } from "@/src/app/utils/createColumns";

const DelegadoTable: React.FC<DelegadoTableProps> = ({
  delegados,
  handleDelete,
  onDelegadoChange,
}) => {
  const columns: GridColDef[] = [
    createColumn("nombre", "NOMBRES", 150),
    createColumn("dni", "DNI", 150),
    createColumn("telefono", "TELÉFONO", 150),
    createColumn("semestre", "SEMESTRE", 150),
    createColumn("email", "EMAIL", 200),
    createColumn("acciones", "ACCIONES", 150, (params) => (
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
    )),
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
          pagination: { paginationModel: { pageSize: 7, page: 0 } },
        }}
        getRowClassName={(params) =>
          params.row.estado === "activo" ? "active-row" : "inactive-row"
        }
        sx={{
          "& .active-row": { backgroundColor: "#fdfdfd" },
          "& .inactive-row": {
            backgroundColor: "#fc8698",
            ":hover": { backgroundColor: "#fc8698" },
          },
        }}
        pageSizeOptions={[7, 12, 18, 24]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};

export default DelegadoTable;
