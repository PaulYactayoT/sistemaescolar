export interface Usuario {
    id: number;
    username: string;
    rol: 'ADMIN' | 'CAJERO';
    token?: string; // Optional for when handling auth response mixing
}
