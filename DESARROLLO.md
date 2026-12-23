# Desarrollo del portfolio

El README de la raíz presenta el perfil de GitHub. La página se construye con React, Vite y Canvas. GitHub Pages sirve la carpeta `docs` de la rama `main`.

## Actualización

Con Node.js 24, ejecuta `npm ci` y `npm run dev`. Los textos están en `src/main.jsx`, la portada en `src/Skyline.jsx`, la pecera en `src/Aquarium.jsx` y los estilos en `src/style.css`.

Ejecuta `npm test` y `npm run build`. Incluye el archivo generado `docs/index.html` junto con los cambios de código en el commit. Es un HTML autónomo que también se puede abrir en local. Para cambiar el perfil edita el README. La imagen estática de GitHub está en `assets/portada.png`.

## Demostraciones

- El tokenizador ejecuta BPE en el navegador con las 16.124 fusiones de [Lynx](https://github.com/allan230807/Lynx-80M/blob/main/tokenizer/lynx-bpe.json). La frase permanece en la página. El modelo conversacional y sus pesos no se cargan.
- El ejemplo de la NBA usa el factor temporal de [calcular_fuerza_viva](https://github.com/allan230807/NBA-analytics-proyect/blob/main/predict.py), con decaimiento de 0,01 por día.
- El contador decorativo comienza en 30. Cada carga en GitHub Pages realiza una petición a [Abacus](https://abacus.jasoncameron.dev/) sin cookies ni referente. El valor es público y cuenta cargas, incluidas las recargas. En local o si el servicio falla, se muestra un contador independiente del navegador.
- Las fuentes se incluyen en la compilación. Consulta [las licencias](AVISOS.txt).
