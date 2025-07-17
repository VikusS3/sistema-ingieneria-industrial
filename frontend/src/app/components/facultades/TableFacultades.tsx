// CursosTable.tsx
import { FacultadesTableProps } from "@/src/app/types/Facultades";
import { Pencil, Trash2 } from "lucide-react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

const TableFacultades: React.FC<FacultadesTableProps> = ({
  facultades,
  onFacultadesChange,
  handleDelete,
}) => {
  const columns: GridColDef[] = [
    createColumn("id", "ID", 100),
    createColumn("unidad_posgrado", "Unidad Posgrado", 280),
    createColumn("vacantes_posgrado", "Vacantes Posgrado", 180),
    createColumn("postulantes_posgrado", "Postulantes Posgrado", 180),
    createColumn("porcentaje_posgrado", "Porcentaje Posgrado", 180),
    createColumn("acciones", "Acciones", 150, (params) => (
      <div className="flex justify-center gap-2 items-center">
        <button
          onClick={() => {
            onFacultadesChange(params.row.id);
          }}
          className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
        >
          <Pencil />
        </button>
        <button
          onClick={() => {
            handleDelete(params.row.id);
          }}
          className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition duration-200"
        >
          <Trash2 />
        </button>
      </div>
    )),
  ];

  const rows = facultades.map((facultad) => ({
    id: facultad.id,
    unidad_posgrado: facultad.unidad_posgrado,
    vacantes_posgrado: facultad.vacantes_posgrado,
    postulantes_posgrado: facultad.postulantes_posgrado,
    porcentaje_posgrado: `${Math.round(
      (facultad.postulantes_posgrado / facultad.vacantes_posgrado) * 100 || 0
    )}%`,
  }));
  return (
    <div style={{ height: 550, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 8, page: 0 } },
        }}
        pageSizeOptions={[8, 16, 24]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};

export default TableFacultades;
