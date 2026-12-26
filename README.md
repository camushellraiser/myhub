# MyHub — Personal Dashboard Center

## Regla permanente de publicación (Aldo Lizares)
Todos los dashboards y aplicaciones web instalables que desarrollamos deben comprobar y aplicar actualizaciones automáticamente al abrirse o volver a primer plano en iPhone/iPad, sin obligar al usuario a borrar y volver a añadir el icono. Mantener favoritos, progreso, preferencias y sesiones. Usar control de versiones, Service Worker limitado a la ruta de la aplicación y prioridad de red para contenido nuevo; conservar la última versión disponible si no hay conexión. No vaciar los datos ni la caché de otros dashboards.

## Publicar cambios en MyHub
- Actualizar la lista `apps` en `app.js` y el contador inicial si corresponde.
- Incrementar el identificador de publicación (formato AAAAMMDD-N) en `index.html` (meta myhub-version y las URL versionadas de JS/CSS) y en la constante VERSION de `sw.js`.
- Publicar los archivos conjuntamente en GitHub Pages cuando sea posible.
- La página comprueba el HTML actual sin usar la caché al cargar, volver a primer plano, recuperar conexión o pulsar «Buscar actualización». Si hay una versión superior, vuelve a cargar por una URL que evita la copia anterior. El Service Worker prioriza la red, con la última copia local como respaldo sin conexión.
- Se mantienen las claves `myhub-favorites` y `myhub-theme` en localStorage y la identidad del manifest.
- El botón de copiar URL de cada tarjeta usa el enlace real, sin abrir ese dashboard.

La primera carga tras incorporar este sistema requiere que el dispositivo reciba la nueva página; una app instalada que todavía ejecuta el código anterior no dispone del mecanismo de comprobación.

## Iconos originales de las aplicaciones
- Para aplicaciones nuevas, reutilizar su `apple-touch-icon` o icono oficial declarado en el HTML/manifest. Copiar el recurso gráfico original (sin redibujarlo) a `app-icons/`, con nombre que incluya los primeros ocho caracteres del SHA del archivo. Añadir la ruta en `appIcons` de `app.js` y `sw.js`, y aumentar la versión. Si una aplicación no tiene icono propio, conservar el símbolo de respaldo.
- Las imágenes se muestran al mismo tamaño, sin deformarlas. El Service Worker guarda localmente las imágenes sin bloquear la actualización si una falla; los nombres según el contenido evitan mostrar versiones antiguas. Si una imagen no carga, se conserva el símbolo alternativo.
- MusicHub y Music Analytics comparten el mismo icono. HomeVisit no declara icono propio.

### Procedencia de los iconos
- `aldo`: `camushellraiser/descubriendo-aldo/assets/favicon.svg` → `app-icons/aldo-c8c7e89d.svg`
- `analytics`: `camushellraiser/plex-tools/analytics/static/icon-192.png` → `app-icons/analytics-871c837c.png`
- `animals`: `camushellraiser/animal-quest/icon.png` → `app-icons/animals-2c68cba8.png`
- `balance`: `camushellraiser/plex-tools/balance/apple-touch-icon.png` → `app-icons/balance-369f1685.png`
- `colors`: `camushellraiser/chromatica/icon-180.png` → `app-icons/colors-56180200.png`
- `cosmiatria`: `camushellraiser/cosmiatria-jalisco/apple-touch-icon.png` → `app-icons/cosmiatria-90da1495.png`
- `family`: `camushellraiser/familyhub/icons/apple-touch-icon.png` → `app-icons/family-32f541b5.png`
- `flags`: `camushellraiser/flagquest/apple-touch-icon.png` → `app-icons/flags-ac85bf72.png`
- `games`: `camushellraiser/gamevault/assets/apple-touch-icon.png` → `app-icons/games-eaca9850.png`
- `ip`: `camushellraiser/ip-pulse/docs/touch-icon.png` → `app-icons/ip-ae38b15b.png`
- `ireland`: `camushellraiser/encargos-irlanda/apple-touch-icon.png` → `app-icons/ireland-3ca011ec.png`
- `marvelatlas`: `camushellraiser/marvelatlas/icon-192.png` → `app-icons/marvelatlas-6a28e9b8.png`
- `money`: `camushellraiser/billetes-del-mundo/apple-touch-icon.png` → `app-icons/money-55dbcf91.png`
- `moviehub`: `camushellraiser/moviehub/apple-touch-icon.png` → `app-icons/moviehub-f3de9ca6.png`
- `music`: `camushellraiser/musichub/apple-touch-icon.png` → `app-icons/music-06716761.png`
- `music-analytics`: `camushellraiser/musichub/apple-touch-icon.png` → `app-icons/music-06716761.png`
- `plex`: `camushellraiser/plex-library/apple-touch-icon.png` → `app-icons/plex-a3f63bd5.png`
- `pokeatlas`: `camushellraiser/pokeatlas/icon.png` → `app-icons/pokeatlas-510c7b7e.png`
- `recipes`: `camushellraiser/julia-recipebook/assets/icon-192.png` → `app-icons/recipes-c9e0eb37.png`
- `tools`: `camushellraiser/plex-tools/apple-touch-icon.png` → `app-icons/tools-252e330f.png`
- `travel`: `camushellraiser/plex-tools/travelspend/apple-touch-icon.png` → `app-icons/travel-2b064afa.png`
- `wonderquest`: `camushellraiser/wonderquest/assets/icon-180.png` → `app-icons/wonderquest-536e6c21.png`
