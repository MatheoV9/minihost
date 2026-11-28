# MINIHOST // HOSTS PARA PS4

Host estático para navegador de PS4, organizado por rangos de firmware. Esta copia personal deriva del proyecto PSPULSE de BlackArch y conserva sus componentes, avisos de licencia y atribuciones obligatorias.

## Uso

1. Publicá el contenido de esta carpeta en la raíz del repositorio de GitHub Pages.
2. En GitHub, configurá Pages para publicar desde la rama `main`, carpeta `/ (root)`.
3. Abrí `https://matheov9.github.io/minihost/` desde el navegador de la PS4.
4. Elegí únicamente la ruta correspondiente al firmware exacto de tu consola.
5. Instalá la caché de cada host antes de usarlo sin conexión.

## Rutas incluidas

| Firmware | Página de entrada |
|---|---|
| 14.00–14.02 | `1400/index.html` |
| 13.02–13.52 | `1352/index.html` |
| 11.00–12.02 / 12.50–13.00 | `1300/index.html` |
| 6.00–11.02 | `css/version-selector.html` |
| 9.00–9.60 | `900/version-selector.html` |
| 7.00–8.52 | `700/version-selector.html` |
| 6.72 | `672/index.html` |
| 5.05 | `505/index.html` |

## Caché sin conexión

El host usa manifiestos AppCache heredados porque forman parte del mecanismo de entrega offline de estos flujos y del navegador de PS4. No muevas ni aplanes las carpetas de firmware. Después de cualquier cambio en archivos cargados por caché, regenerá los manifiestos que incluyan hashes y probá una instalación limpia.

## Compatibilidad y límites

- La detección de firmware y los recursos son específicos de cada ruta.
- No hay garantía de que todos los intentos del exploit funcionen en todas las consolas; el resultado puede variar por firmware, memoria disponible y estado del navegador.
- La interfaz fue traducida y rebrandeada; los módulos de bajo nivel, binarios y cadenas técnicas de diagnóstico se conservaron para no alterar su comportamiento.
- La compatibilidad final con WebKit debe comprobarse en una PS4 real. Una validación estática no reemplaza esa prueba.

## Créditos, atribución y licencias

**Proyecto de origen:** PSPULSE / PlayStation Pulse.

**Autor:** [BlackArch](https://t.me/sudoBlackArch)  
**Comunidad:** [PlayStation Pulse](https://t.me/PlayStation_Pulse)

El proyecto de origen indica expresamente que los enlaces al autor y a la comunidad deben permanecer en todas las páginas donde se utilicen sus materiales. Por eso se mantienen de forma discreta en los pies de página. También se conservan los avisos de copyright y licencia incluidos por los autores de los componentes de terceros (por ejemplo, PSFree y módulos con licencia GNU). No se eliminaron ni se modificaron los payloads binarios.

Este proyecto no está afiliado ni respaldado por Sony Interactive Entertainment. Usalo bajo tu propia responsabilidad.
