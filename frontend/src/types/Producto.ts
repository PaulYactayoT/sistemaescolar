export interface Categoria {
    id: number;
    nombre: string;
    descripcion?: string;
}

export interface Proveedor {
    id: number;
    nombre: string;
    ruc: string;
    direccion?: string;
    telefono?: string;
    email?: string;
}

export interface Producto {
    id: number;
    nombre: string;
    descripcion?: string;
    precio: number;
    stock: number;
    imagenUrl?: string;
    codigoBarras?: string;
    marca?: string;
    categoria?: Categoria;
    proveedor?: Proveedor;
}
