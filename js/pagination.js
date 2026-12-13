import { obtenerSeries } from './api.js';

export const POR_PAGINA = 20;

const cache = [];      // series ya descargadas
let paginaApi = 0;     // siguiente página por pedir a la API
let hayMas = true;

// Entrega las series de la página visual y pide más a la API solo si hacen falta.
export async function obtenerPagina(numero) {
  const fin = numero * POR_PAGINA;
  // Se pide una serie de más para saber si existe una página siguiente.
  while (hayMas && cache.length <= fin) {
    const nuevas = await obtenerSeries(paginaApi);
    if (nuevas.length === 0) hayMas = false;
    else {
      cache.push(...nuevas);
      paginaApi++;
    }
  }
  return {
    series: cache.slice(fin - POR_PAGINA, fin),
    haySiguiente: cache.length > fin,
  };
}
