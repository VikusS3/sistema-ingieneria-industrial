import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { AlumnosInscritosTableProps } from "@/src/app/types";

const columns: GridColDef[] = [
  { field: "nro", headerName: "Nro", width: 80 },
  //   { field: "facultad", headerName: "Facultad", width: 150 },
  { field: "programa", headerName: "Programa", width: 150 },
  { field: "semestre", headerName: "Semestre", width: 150 },
  { field: "codigo_postulante", headerName: "Código Postulante", width: 150 },
  { field: "apellido_paterno", headerName: "Apellido Paterno", width: 150 },
  { field: "apellido_materno", headerName: "Apellido Materno", width: 150 },
  { field: "nombres", headerName: "Nombres", width: 150 },
  { field: "nro_documento", headerName: "Nro Documento", width: 150 },
  { field: "nro_secuencia", headerName: "Nro Secuencia", width: 150 },
  { field: "telefono_fijo", headerName: "Teléfono Fijo", width: 150 },
  { field: "telefono_celular", headerName: "Teléfono Celular", width: 150 },
  { field: "correo_electronico", headerName: "Correo Electrónico", width: 200 },
  { field: "fecha_nacimiento", headerName: "Fecha Nacimiento", width: 150 },
  { field: "pais", headerName: "País", width: 150 },
  { field: "sexo", headerName: "Sexo", width: 150 },
  { field: "estado_civil", headerName: "Estado Civil", width: 150 },
  { field: "domicilio", headerName: "Domicilio", width: 200 },
  { field: "bachiller", headerName: "Bachiller", width: 150 },
  {
    field: "universidad_bachiller",
    headerName: "Universidad Bachiller",
    width: 200,
  },
  { field: "año_bachiller", headerName: "Año Bachiller", width: 150 },
  { field: "magister", headerName: "Magister", width: 150 },
  {
    field: "universidad_magister",
    headerName: "Universidad Magister",
    width: 200,
  },
  { field: "año_magister", headerName: "Año Magister", width: 150 },
  { field: "centro_laboral", headerName: "Centro Laboral", width: 200 },
  { field: "cargo_actual", headerName: "Cargo Actual", width: 150 },
  { field: "año_cargo", headerName: "Año Cargo", width: 150 },
  {
    field: "fecha_hora_inscripcion",
    headerName: "Fecha Hora Inscripción",
    width: 200,
  },
  { field: "ap_casada", headerName: "Apellido Casada", width: 150 },
  { field: "discapacidad", headerName: "Discapacidad", width: 150 },
  { field: "tipo_discapacidad", headerName: "Tipo Discapacidad", width: 150 },
];

const PostulantesTable: React.FC<AlumnosInscritosTableProps> = ({
  alumnosInscritos,
}) => {
  const rows = alumnosInscritos.map((alumno, index) => ({
    id: index + 1,
    nro: index + 1,
    // facultad: alumno.facultad,
    programa: alumno.programa,
    semestre: alumno.semestre,
    codigo_postulante: alumno.codigo_postulante,
    apellido_paterno: alumno.apellido_paterno,
    apellido_materno: alumno.apellido_materno,
    nombres: alumno.nombres,
    nro_documento: alumno.nro_documento,
    nro_secuencia: alumno.nro_secuencia,
    telefono_fijo: alumno.telefono_fijo,
    telefono_celular: alumno.telefono_celular,
    correo_electronico: alumno.correo_electronico,
    fecha_nacimiento: alumno.fecha_nacimiento,
    pais: alumno.pais,
    sexo: alumno.sexo,
    estado_civil: alumno.estado_civil,
    domicilio: alumno.domicilio,
    bachiller: alumno.bachiller,
    universidad_bachiller: alumno.universidad_bachiller,
    año_bachiller: alumno.año_bachiller,
    magister: alumno.magister,
    universidad_magister: alumno.universidad_magister,
    año_magister: alumno.año_magister,
    centro_laboral: alumno.centro_laboral,
    cargo_actual: alumno.cargo_actual,
    año_cargo: alumno.año_cargo,
    fecha_hora_inscripcion: alumno.fecha_hora_inscripcion,
    ap_casada: alumno.ap_casada,
    discapacidad: alumno.discapacidad,
    tipo_discapacidad: alumno.tipo_discapacidad,
  }));

  return (
    <div style={{ height: 650, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 10, page: 0 } },
        }}
        pageSizeOptions={[5, 10, 20]}
        pagination
        sx={{
          "& .MuiDataGrid-row": {
            backgroundColor: "#f9f9f9", // Color de las filas
            "&:nth-of-type(even)": {
              backgroundColor: "#f0f0f0", // Color alterno para filas pares
            },
            "&:hover": {
              backgroundColor: "#d3d3d3", // Color al pasar el cursor
            },
          },
        }}
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </div>
  );
};

export default PostulantesTable;
