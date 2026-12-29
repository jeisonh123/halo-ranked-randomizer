# Halo Infinite · Ranked Arena Randomizer

Aplicación web estática (HTML, CSS y JavaScript) con soporte PWA e historial compartido mediante Supabase.

## Archivos del proyecto
- `index.html`: estructura de la página y controles.
- `styles.css`: diseño adaptable a celular y escritorio.
- `app.js`: sorteo de cinco mapas diferentes con cinco categorías de modo sin repetir; guardado, consulta, historial, enlaces individuales, WhatsApp e imagen del resultado.
- `config.js`: URL del proyecto Supabase y publishable key pública.
- `manifest.json`: metadatos para instalar la página como aplicación.
- `sw.js`: caché de archivos estáticos. Las consultas a Supabase no se guardan en caché.
- `assets/`: icono y miniaturas vectoriales locales de respaldo.

## Bases y modos configurados
- Lattice: King of the Hill, Oddball.
- Solitude: King of the Hill, Slayer.
- Live Fire: Slayer, King of the Hill, Strongholds, Oddball.
- Empyrean: Capture the Flag (3 Captures).
- Streets: Oddball, Slayer, King of the Hill, Strongholds.
- Vacancy: Slayer, Oddball, King of the Hill.
- Recharge: Slayer, Strongholds, King of the Hill, Oddball.
- Aquarius: Capture the Flag (5 Captures).

Total: 8 mapas y 21 combinaciones mapa-modo. Argyle, Origin, Catalyst y Fortress no están incluidos. Capture the Flag (3/5 Captures) se considera una misma categoría al impedir modos repetidos dentro de un sorteo.

## Supabase
La aplicación usa la tabla `public.draws` ya creada en Supabase. Debe tener las columnas `id`, `team`, `maps` y `created_at`, con RLS habilitado y políticas que permitan a `anon` y `authenticated` consultar e insertar. El trigger `keep_last_500_draws` conserva los 500 sorteos más recientes.

`config.js` contiene una publishable key, diseñada para uso público en el navegador. No incluir nunca una `service_role` key ni una contraseña de base de datos en archivos del sitio.

## Publicar en GitHub Pages
1. Descomprime el ZIP.
2. Sube a la raíz del repositorio los archivos nuevos y modificados indicados en las instrucciones de entrega.
3. Conserva la carpeta `assets/` y sus archivos existentes.
4. GitHub Pages debe publicar desde la rama `main` y la carpeta `/ (root)`.
5. Abre la página con HTTPS. La conexión a Supabase requiere internet.

## Funcionamiento
- Cada sorteo selecciona cinco mapas diferentes y asigna cinco categorías de modo distintas, respetando las compatibilidades configuradas.
- Cada resultado se guarda en Supabase y recibe un enlace individual con su identificador.
- El historial muestra hasta 500 sorteos compartidos.
- WhatsApp comparte los cinco mapas, modos, equipo y enlace individual.
- El botón de imagen comparte un PNG cuando el navegador lo permite; de lo contrario lo descarga.

## Imágenes de mapas
Las tarjetas cargan imágenes locales desde assets/maps usando los nombres exactos: Lattice.jpg, Solitude.png, Live Fire.jpg, Empyrean.png, Streets.jpg, Vacancy.jpg, Recharge.jpg y Aquarius.jpg. La vista previa social de WhatsApp usa una imagen OG estática (Solitude.png), porque GitHub Pages/HTML estático no puede generar metadatos distintos por sorteo para los rastreadores que no ejecutan JavaScript. Para que WhatsApp la lea, og:image debe resolverse a una URL absoluta pública al desplegar el sitio; algunos rastreadores no aceptan rutas relativas.


ACTUALIZACIÓN
- Los botones de compartir sorteo y compartir imagen usan el mismo icono y estilo.
- El mensaje de ambos botones es idéntico e incluye la etiqueta "Ver sorteo".
- La imagen generada ya no contiene código QR; muestra el enlace visible.
- Las imágenes de mapas se cargan exclusivamente desde assets/maps con nombres locales.
- Faltan por incorporar las ocho imágenes reales: revisa assets/maps/IMAGENES_PENDIENTES.txt.
