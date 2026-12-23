# Desarrollo del portfolio

El README de la raíz presenta el perfil de GitHub. La página se construye con React, Vite y Canvas. GitHub Pages sirve la carpeta `docs` de la rama `main`.

## Actualización

Con Node.js 24, ejecuta `npm ci` y `npm run dev`. Los textos están en `src/main.jsx`, la portada en `src/Skyline.jsx`, el terminal simulado en `src/Macintosh.jsx`, los proyectos personales en `src/Showcase.jsx`, las habilidades en `src/Skills.jsx`, la experiencia y la formación en `src/TrackRecord.jsx`, el contacto en `src/Contact.jsx` y los estilos en `src/style.css`.

Ejecuta `npm test` y `npm run build`. Incluye `docs/index.html` y los dos PDF generados en `docs/` junto con los cambios de código. Para abrir la web en local, conserva los PDF junto al HTML. Para cambiar el perfil edita el README. La imagen estática de GitHub está en `assets/portada.png`.

## Demostraciones

- El tokenizador ejecuta BPE en el navegador con las 16.124 fusiones de [Lynx](https://github.com/allan230807/Lynx-80M/blob/main/tokenizer/lynx-bpe.json). La frase permanece en la página. El modelo conversacional y sus pesos no se cargan.
- El ejemplo de la NBA usa el factor temporal de [calcular_fuerza_viva](https://github.com/allan230807/NBA-analytics-proyect/blob/main/predict.py), con decaimiento de 0,01 por día.
- Las fuentes se incluyen en la compilación. Consulta [las licencias](AVISOS.txt).


## Idiomas y recursos

Los enlaces `?lang=es` y `?lang=en` eligen el idioma al abrir la página. El selector guarda la preferencia en el navegador. Los CV de una página se mantienen en `public/CV-Allan-Arcia-ES.pdf` y `public/CV-Allan-Arcia-EN.pdf`. Vite copia los archivos al directorio de publicación. La barra permite abrir el PDF y la sección de contacto permite descargarlo.

La mascota usa la hoja de sprites original de Lynx. El terminal funciona en el navegador con comandos predefinidos, sin acceso al sistema del visitante. El pie de página calcula los tokens del texto visible con el tokenizador local de Lynx.

## Interacciones

- `src/ProjectArt.jsx` dibuja la cancha con Canvas y anima el robot con SVG. El desplazamiento controla la posición de Lynx en ambos sentidos. También se puede lanzar un triple o simular una alerta con un clic, un toque o el teclado.
- `src/commands.mjs` agrupa entradas del terminal. Las respuestas son locales. Los comandos desconocidos reciben una broma en el idioma activo.
- `src/TokenDrop.jsx` contiene el minijuego. Para empezar, escribe `jugar` o `game` y confirma en la pantalla. Mueve a Lynx con las flechas, A y D, el ratón o el dedo. Atrapa diez monedas y esquiva las X. Con Escape o Terminal vuelves al historial.
- `src/TokenMeter.jsx` cuenta los tokens de las secciones principales. El marcador animado se activa al llegar al pie de página y ofrece repetir el recuento.

- `src/Keyboard.jsx` escucha las pulsaciones que llegan a la pantalla del Macintosh. El teclado táctil permite introducir comandos y usar las flechas del minijuego sin abrir el teclado del sistema.
- `src/certificates/` contiene vistas de las tres credenciales de HackerRank. Cada una se enlaza con su comprobante oficial. El curso CS50x figura de forma independiente.
- `src/retrieve.mjs` ilustra la recuperación léxica sobre notas locales del portfolio. Se muestra el fragmento encontrado y su repositorio de origen.

- `src/Aquarium.jsx` dibuja la pecera y los sprites en Canvas. `src/reef.mjs` asigna cada bocado al pez libre más cercano. La partida se conserva al girar el teléfono y los peces descansan fuera de pantalla. Con movimiento reducido, los bocados se cuentan al instante.

## Métricas reproducibles

- **NBA Analytics** · En [games.csv](https://github.com/allan230807/NBA-analytics-proyect/blob/main/archive/games.csv), filtra `SEASON` entre 2018 y 2021 inclusive. Hay 5.257 filas y 5.228 valores distintos de `GAME_ID`. La cifra describe el conjunto de datos. El tablero permite consultar ejemplos.
- **Alerts Bot** · [APScheduler](https://github.com/allan230807/alerts-bot/blob/main/app.py) programa una ejecución cada hora. El [motor](https://github.com/allan230807/alerts-bot/blob/main/core/bot_server.py) recorta la lista a 25 activos antes del análisis.
- **Margarita AI** · La [interfaz](https://github.com/allan230807/agente-viajes/blob/main/app/page.tsx) envía 25 playas, 22 restaurantes y 18 actividades de los [datos locales](https://github.com/allan230807/agente-viajes/tree/main/data) a una [ruta con dos modelos](https://github.com/allan230807/agente-viajes/blob/main/app/api/travel/route.ts).
- **333 Joyas** · El catálogo incluye [diez tipos de tejido](https://github.com/allan230807/333-joyas-page/blob/main/src/lib/tejidos.ts).

## Pruebas en teléfono

1. Abre los dos idiomas y comprueba el menú, los enlaces de contacto y el PDF correspondiente.
2. Desde el menú, abre Macintosh. Prueba `whoami`, Intro, el historial con ↑ y el borrado mantenido. Alterna entre el teclado local y el del dispositivo. Comprueba también la orientación horizontal.
3. Recorre la página en ambos sentidos. Comprueba que Lynx se desplaza en la cancha y que el contador de tokens se activa al llegar al pie. Repite con la preferencia de movimiento reducido.
