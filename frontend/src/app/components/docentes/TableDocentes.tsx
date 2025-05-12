/* eslint-disable @typescript-eslint/no-explicit-any */
import { Pencil, ShieldBan } from "lucide-react";
import { DocenteTableProps } from "@/src/app/types/Docente";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

export const TableDocentes: React.FC<DocenteTableProps> = ({
  docentes,
  onDocenteChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    createColumn("nombre", "NOMBRES", 150),
    createColumn("apellido", "APELLIDOS", 150),
    createColumn("dni", "DNI", 130),
    //createColumn("grado_academico", "GRADO ACADÉMICO", 180),
    createColumn("telefono", "TELÉFONO", 130),
    createColumn("cumpleanios", "CUMPLEAÑOS", 130),
    createColumn("email", "EMAIL", 200),
    //createColumn("contrato", "CONTRATO", 130),
    createColumn("acciones", "ACCIONES", 150, (params) => (
      <div className="flex justify-center gap-2">
        <button
          onClick={() => onDocenteChange(params.row.id)}
          className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
        >
          <Pencil />
        </button>
        <button
          className={`p-2 rounded ${
            params.row.estado === 0
              ? "bg-red-500 text-white hover:bg-red-600"
              : "bg-gray-400 text-gray-200 cursor-not-allowed"
          }`}
          onClick={() => params.row.estado === 0 && handleDelete(params.row.id)}
          disabled={params.row.estado !== 0}
        >
          <ShieldBan />
        </button>
      </div>
    )),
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
        <div className="flex justify-center items-center">
          <span className="px-2 py-1 bg-red-500 text-white text-sm rounded-lg">
            Los docentes en rojo son docentes inactivos
          </span>
        </div>
      </footer>
    </div>
  );
};
