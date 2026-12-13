const URL_BASE = 'https://api.tvmaze.com/shows';

// Devuelve las series de una página de la API (lista vacía si ya no hay más).
export async function obtenerSeries(paginaApi) {
  const respuesta = await fetch(`${URL_BASE}?page=${paginaApi}`); // petición GET
  if (respuesta.status === 404) return [];
  if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status}`);
  return respuesta.json();
}
