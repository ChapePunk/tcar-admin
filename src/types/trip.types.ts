export interface Trip {
  id: string;
  usuarioNombre: string;
  userId: string;
  estatus: 'buscando' | 'aceptado' | 'en_curso' | 'finalizado' | 'cancelado';
  tarifaEstimada: number;
  origen: {
    direccion: string;
    lat: number;
    lon: number;
  };
  destino: {
    direccion: string;
    lat: number;
    lon: number;
  };
  driverId?: string;
  creadoEn?: Date;
  finalizadoEn?: Date;
  montoChofer?: number;
  montoComision?: number;
}

export type TripStatus = 'buscando' | 'aceptado' | 'en_curso' | 'finalizado' | 'cancelado';