import { Producto } from './Producto';
import { Usuario } from './Usuario';

// For existing clients
export interface Cliente {
    id: number;
    nombre: string;
    apellido: string;
    dni?: string;
    email?: string;
}

export interface DetalleVenta {
    id?: number;
    producto: Producto;
    cantidad: number;
    precioUnitario: number;
    subtotal?: number;
}

export interface Venta {
    id?: number;
    fecha?: string;
    total?: number;
    cliente?: Cliente | null;
    usuario?: Usuario;
    detalles?: DetalleVenta[];
}
