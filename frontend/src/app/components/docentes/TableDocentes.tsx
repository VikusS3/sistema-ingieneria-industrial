/* eslint-disable @typescript-eslint/no-explicit-any */
import { Pencil, ShieldBan } from "lucide-react";
import { DocenteTableProps } from "@/src/app/types";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

export const TableDocentes: React.FC<DocenteTableProps> = ({
  docentes,
  onDocenteChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    { field: "nombre", headerName: "NOMBRES", width: 150 },
    { field: "apellido", headerName: "APELLIDOS", width: 150 },
    { field: "dni", headerName: "DNI", width: 130 },
    { field: "grado_academico", headerName: "GRADO ACADÉMICO", width: 180 },
    { field: "telefono", headerName: "TELÉFONO", width: 130 },
    { field: "cumpleanios", headerName: "CUMPLEAÑOS", width: 130 },
    { field: "email", headerName: "EMAIL", width: 200 },
    { field: "contrato", headerName: "CONTRATO", width: 130 },
    {
      field: "acciones",
      headerName: "ACCIONES",
      width: 150,
      renderCell: (params) => (
        <div className="flex justify-center gap-2">
          <button
            onClick={() => onDocenteChange(params.row.id)}
            className="p-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
          >
            <Pencil />
          </button>
          <button
            className={`px-3 py-2 rounded ${
              params.row.estado === 0
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-gray-400 text-gray-200 cursor-not-allowed"
            }`}
            onClick={() =>
              params.row.estado === 0 && handleDelete(params.row.id)
            }
            disabled={params.row.estado !== 0}
          >
            <ShieldBan size={20} />
          </button>
        </div>
      ),
    },
  ];

  const rows = docentes.map((docente) => ({
    id: docente.id_docente,
    ...docente,
  }));

  const getRowClassName = (params: any) =>
    params.row.estado === 0 ? "active-row" : "inactive-row";

  return (
    <div style={{ height: 550, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        getRowClassName={getRowClassName}
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
        sx={{
          "& .active-row": { backgroundColor: "#fdfdfd" },
          "& .inactive-row": {
            backgroundColor: "#fc8698",
            ":hover": { backgroundColor: "#fc8698" },
          },
        }}
        initialState={{
          pagination: { paginationModel: { pageSize: 8, page: 0 } },
        }}
        pagination
        pageSizeOptions={[8, 12, 18, 24]}
      />
      <footer className="mt-4 p-2 bg-gray-100 rounded shadow-md">
        <p className="text-sm text-center text-gray-600">
          * Los docentes en rojo son docentes inactivos
        </p>
      </footer>
    </div>
  );
};
