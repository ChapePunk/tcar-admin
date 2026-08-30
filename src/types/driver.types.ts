export interface Driver {
  id: string;
  nombre: string;
  apellido?: string;
  email: string;
  telefono: string;
  disponible: boolean;
  bloqueadoPorSaldo: boolean;
  saldoPendiente: number;
  estatus: 'pendiente_verificacion' | 'aprobado' | 'rechazado';
  vehiculoMarca?: string;
  vehiculoModelo?: string;
  vehiculoPlacas?: string;
  vehiculoAnio?: number;
  tipoLicencia?: string;
  fotoUrl?: string;
  fotoLicenciaUrl?: string;
  ubicacion?: {
    latitude: number;
    longitude: number;
  };
  edad?: number;
  sexo?: string;
  direccion?: string;
}

export type DriverStatus = 'pendiente_verificacion' | 'aprobado' | 'rechazado';