# EVAL_FINAL_DES_WEB1
Proyecto final desarrollo de software
# SeriesFlix
Catálogo de series en JavaScript Vanilla, con tarjetas (póster, título, año) y paginación.

## Estructura
- `index.html`: estructura base
- `css/styles.css`: estilos
- `js/api.js`: consumo de la API (fetch, async/await)
- `js/card.js`: componente de tarjeta
- `js/pagination.js`: paginación y caché
- `js/main.js`: eventos y renderizado del DOM
- `capturas/`: capturas de pantalla

## Ejecución
Los módulos ES necesitan un servidor local (no basta con abrir el archivo con doble clic):
- VS Code: extensión Live Server, "Open with Live Server", o
- `npx serve .` y abrir la dirección que muestre la consola.

## API utilizada
TVMaze (https://www.tvmaze.com/api), `GET https://api.tvmaze.com/shows?page=N`, sin autenticación.
La API entrega hasta 250 series por página; la aplicación muestra 20 por vista y pide más cuando se necesitan.
