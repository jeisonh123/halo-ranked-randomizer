# Halo Infinite · Ranked Arena Randomizer

Aplicación web estática (HTML, CSS y JavaScript) con soporte PWA.

## Archivos
- `index.html`: estructura de la página.
- `styles.css`: diseño adaptable a celular y escritorio.
- `app.js`: sorteo aleatorio de equipo, cinco mapas distintos y modos compatibles.
- `manifest.json`: metadatos para instalar la página como aplicación.
- `sw.js`: caché básica para abrir la aplicación después de la primera visita.
- `assets/`: icono y miniaturas vectoriales locales de respaldo. Las tarjetas intentan cargar capturas reales de cada mapa desde sus fuentes originales; si alguna fuente no responde, se muestra la miniatura local.

## Publicar en internet
1. Descomprime el ZIP.
2. Sube **todo el contenido** de esta carpeta a la raíz de un repositorio de GitHub.
3. En GitHub abre `Settings > Pages`.
4. En `Build and deployment`, selecciona `Deploy from a branch`.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
6. Espera a que GitHub Pages publique el sitio. Debe abrirse mediante HTTPS para que funcione la instalación PWA.

También puedes arrastrar la carpeta descomprimida a Netlify Drop o subirla a otro hosting estático con HTTPS.

## Instalar en el celular
- La página no muestra botones, avisos ni ventanas que pidan instalarla.
- Android: si el usuario desea crear un acceso directo, puede hacerlo desde el menú del navegador (por ejemplo, Chrome > menú ⋮ > `Añadir a pantalla de inicio` o `Instalar aplicación`, según el dispositivo).
- iPhone: si el usuario desea crear un acceso directo, puede hacerlo desde Safari > Compartir > `Añadir a pantalla de inicio`.

## Personalizar mapas y modos
Edita el arreglo `MAPS` al inicio de `app.js`. Cada mapa tiene `name`, `image` y `modes`. Mantén las rutas de imágenes dentro de `assets/maps/` o actualiza `image` con una URL de imagen que tengas derecho a utilizar.

## Imágenes de las bases
Las tarjetas usan capturas de Halo Infinite alojadas en sus fuentes originales. La página necesita conexión a internet para cargar estas imágenes externas. Si una fuente deja de estar disponible o bloquea la carga, se muestra una ilustración vectorial local de respaldo. Las imágenes pertenecen a sus respectivos titulares y se enlazan desde sus páginas/CDN originales.

Fuentes de imágenes consultadas:
- Aquarius: https://wiki.halo.fr/images/2/2f/HINF-Aquarius_map_01_%28Tyler_Feddeler%29.jpg
- Argyle: https://halo.wiki.gallery/images/thumb/8/8b/HINF_ArgyleCenter.png/1200px-HINF_ArgyleCenter.png
- Empyrean: https://support.halowaypoint.com/hc/article_attachments/11375437244564
- Lattice: https://support.halowaypoint.com/hc/article_attachments/39983188379924
- Live Fire: https://wiki.halo.fr/images/d/d6/HINF-Live_Fire_map_01.jpg
- Recharge: https://cdn.mos.cms.futurecdn.net/E3h6iC4xHJXf8EASKwdJFP.jpg
- Solitude: https://clan.akamai.steamstatic.com/images/38365036/2e19a2fb4d1d5ad28acec56af1b8d8c08598afd4.png
- Streets: https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A560%2Ccw%3A1440%2Cch%3A1440%2Cq%3A80%2Cw%3A1440/9gDpoesQ56cFLKnFMG5UPH.jpg
- Vacancy: https://d1lss44hh2trtw.cloudfront.net/resize?sign=FTYLWEduB7_8EiBo3fZZFKLSI0InyLavWhWIjPkkOvU&type=webp&url=https%3A%2F%2Fshacknews-www.s3.amazonaws.com%2Fassets%2Feditorial%2F2025%2F11%2Fhalo-infinite-vacancy-005.jpg&width=986

## Datos de modos
Las combinaciones de Ranked Arena se basan en la lista publicada por Halo Support:
https://support.halowaypoint.com/hc/en-us/articles/17920041655188-Halo-Infinite-Multiplayer-Playlists

El conjunto de mapas sigue la selección confirmada para este proyecto: Aquarius, Argyle, Empyrean, Lattice, Live Fire, Recharge, Solitude, Streets y Vacancy. Origin se excluye.
