import { obtenerPagina } from './pagination.js';
import { crearTarjeta } from './card.js';

const $ = (id) => document.getElementById(id);
let paginaActual = 1;

async function mostrarPagina(numero) {
  $('estado').textContent = 'Cargando…';
  $('anterior').disabled = true;
  $('siguiente').disabled = true;
  let haySiguiente = true;

  try {
    const resultado = await obtenerPagina(numero);
    haySiguiente = resultado.haySiguiente;
    paginaActual = numero;
    $('catalogo').replaceChildren(...resultado.series.map(crearTarjeta));
    $('estado').textContent = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (error) {
    console.error(error);
    $('estado').textContent = 'No se pudieron cargar las series. Revisa tu conexión y vuelve a intentar.';
  }

  $('pagina').textContent = `Página ${paginaActual}`;
  $('anterior').disabled = paginaActual === 1;
  $('siguiente').disabled = !haySiguiente;
}

$('anterior').addEventListener('click', () => mostrarPagina(paginaActual - 1));
$('siguiente').addEventListener('click', () => mostrarPagina(paginaActual + 1));

mostrarPagina(1);
