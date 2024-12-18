// CursosTable.tsx

import { CursosTableProps } from "@/src/app/types";
import { Pencil, Trash2 } from "lucide-react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";

const CursosTable: React.FC<CursosTableProps> = ({
  cursos,
  onCursoChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    { field: "id_programa", headerName: "PROGRAMA", width: 250 },
    { field: "nombre", headerName: "CURSO", width: 250 },
    { field: "ciclo", headerName: "CICLO", width: 110 },
    { field: "seccion", headerName: "SECCIÓN", width: 110 },
    { field: "creditaje", headerName: "CRÉDITOS", width: 130 },
    { field: "id_delegado", headerName: "DELEGADO", width: 120 },
    {
      field: "actions",
      headerName: "ACCIONES",
      width: 150,
      renderCell: (params) => (
        <div className="flex space-x-2 justify-center items-center">
          <button
            className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
            onClick={() => onCursoChange(params.row.id)}
          >
            <Pencil size={20} />
          </button>
          <button
            className="px-3 py-2 rounded bg-red-500 text-white hover:bg-red-600"
            onClick={() => handleDelete(params.row.id)}
          >
            <Trash2 size={20} />
          </button>
        </div>
      ),
    },
  ];

  const rows = cursos.map((curso) => ({
    id: curso.id_curso,
    id_programa: curso.programa.nombre,
    nombre: curso.nombre,
    ciclo: curso.ciclo,
    seccion: curso.seccion,
    creditaje: curso.creditaje,
    id_delegado: curso.delegado.nombre,
  }));
  return (
    <div style={{ height: 450, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 6, page: 0 } },
        }}
        pageSizeOptions={[6, 12, 20]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};

export default CursosTable;
