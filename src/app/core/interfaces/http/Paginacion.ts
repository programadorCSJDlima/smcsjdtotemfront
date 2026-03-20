export interface Paginacion<T> {
    paginaActual: number;
    elementosTotales:number;
    elementosPorPagina: number;
    paginasTotales: number;
    contenido: T[]
}