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
