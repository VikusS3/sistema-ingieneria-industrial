export interface Eventos {
  id_evento: number;
  tipo: string;
  nombre: string;
  dia: string;
  hora: string;
  lugar: string;
  ponentes: string;
  detalles: string;
  estado: string;
}

export interface EventosTipoStats {
  tipo: string;
  total: number;
}

export interface EventosAnioStats {
  anio: number;
  total: number;
}

export interface EventosMesStats {
  mes: number;
  total: number;
  mes_nombre: string;
}

export interface EventosResponse {
  current_page: number;
  data: Eventos[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface EventosTableUserProps {
  eventos: Eventos[];
}

export interface EventoFormProps {
  eventoId?: number; // Para distinguir entre crear y editar
  onEventoChange: (id?: number) => void; // Prop para notificar al padre que se cambió el evento
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se guardó el evento
}

export interface EventoListProps {
  shouldRefresh: boolean;
  onEventoChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface EventosTableProps {
  eventos: Eventos[];
  onEventoChange: (id: number) => void;
  handleDelete: (id: number) => void;
}
