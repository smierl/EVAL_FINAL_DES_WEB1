// Componente reutilizable: construye la tarjeta de una serie.
export function crearTarjeta({ name, image, premiered }) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'card';

  let portada;
  if (image?.medium) {
    portada = document.createElement('img');
    portada.src = image.medium;
    portada.alt = `Póster de ${name}`;
    portada.loading = 'lazy';
  } else {
    portada = document.createElement('div');
    portada.className = 'sin-imagen';
    portada.textContent = 'Sin imagen';
  }

  const titulo = document.createElement('h2');
  titulo.textContent = name;

  const anio = document.createElement('p');
  anio.textContent = premiered ? premiered.slice(0, 4) : 'Año desconocido';

  tarjeta.append(portada, titulo, anio);
  return tarjeta;
}
