import { SilabusTableUserProps } from "@/src/app/types/Silabus";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { createColumn } from "../../utils/createColumns";

const columns: GridColDef[] = [
  createColumn("id_programa", "PROGRAMA", 350),
  createColumn("ciclo", "CICLO", 100),
  createColumn("id_docente", "DOCENTE", 150),
  createColumn("id_semestre", "SEMESTRE", 150),
  createColumn("id_curso", "CURSO", 250),
  createColumn("pdf_path", "PDF", 200, (params) => (
    <a
      target="_blank"
      href={params.value as string}
      className="hover:underline text-blue-500"
    >
      Ver PDF
    </a>
  )),
];

export const TableSilabusUser: React.FC<SilabusTableUserProps> = ({
  silabus,
}) => {
  const rows = silabus.map((silabus, index) => ({
    id: index + 1,
    id_programa: silabus.programa.nombre,
    ciclo: silabus.curso.ciclo,
    id_docente: silabus.docente.nombre,
    id_semestre: silabus.semestre.nombre,
    id_curso: silabus.curso.nombre,
    pdf_path: silabus.pdf_url,
  }));

  return (
    <div style={{ height: 450, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 7, page: 0 } },
        }}
        sx={{
          "& .active-row": {
            backgroundColor: "#fdfdfd", // Verde para filas activas
          },
          "& .inactive-row": {
            backgroundColor: "#ffe0e0", // Rojo para filas inactivas
            "&:hover": {
              backgroundColor: "#ffe0e0", // Evita que el hover cambie el color
              cursor: "not-allowed", // Cambia el cursor para indicar que está deshabilitado
            },
          },
        }}
        pageSizeOptions={[7, 14, 21]}
        pagination
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};
