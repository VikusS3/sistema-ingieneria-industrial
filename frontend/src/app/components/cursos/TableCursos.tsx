// CursosTable.tsx

import { CursosTableProps } from "@/src/app/types";
import { Pencil, Trash2 } from "lucide-react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

const CursosTable: React.FC<CursosTableProps> = ({
  cursos,
  onCursoChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    createColumn("id", "ID", 70),
    createColumn("id_programa", "Programa", 150),
    createColumn("nombre", "Nombre", 150),
    createColumn("ciclo", "Ciclo", 150),
    createColumn("seccion", "Sección", 150),
    createColumn("creditaje", "Creditaje", 150),
    createColumn("id_delegado", "Delegado", 150),
    createColumn("acciones", "Acciones", 150, (params) => (
      <div className="flex justify-center gap-2">
        <button
          onClick={() => {
            onCursoChange(params.row.id);
          }}
          className="p-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
        >
          <Pencil />
        </button>
        <button
          onClick={() => {
            handleDelete(params.row.id);
          }}
          className="p-1 bg-red-500 text-white rounded hover:bg-red-600 transition duration-200"
        >
          <Trash2 />
        </button>
      </div>
    )),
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
