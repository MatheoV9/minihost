# MINIHOST // HOSTS PARA PS4

Host web para el navegador de PlayStation 4, con herramientas, exploits y recursos organizados según la versión del firmware. MINIHOST ofrece una interfaz personalizada y un acceso centralizado a distintos hosts para facilitar su uso desde la consola.

Este proyecto es una adaptación personal basada en componentes de **PSPULSE / PlayStation Pulse**, de BlackArch. Se conservan los componentes originales, sus avisos de licencia y las atribuciones correspondientes.

## Sobre el proyecto

MINIHOST reúne distintas rutas y recursos para PS4 en un único sitio web. La interfaz fue personalizada y reorganizada para facilitar la navegación entre las versiones de firmware disponibles.

La disponibilidad y el funcionamiento de cada recurso dependen de sus requisitos específicos y de la versión del sistema.

## Uso

1. Abrí [MINIHOST](https://matheov9.github.io/minihost/) desde el navegador de tu PS4.
2. Seleccioná la ruta correspondiente al firmware exacto de tu consola.
3. Seguí las indicaciones de la página seleccionada.
4. Instalá la caché del host antes de intentar utilizarlo sin conexión, cuando corresponda.

**Importante:** utilizá únicamente los recursos compatibles con la versión de firmware de tu consola.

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

Algunos hosts utilizan manifiestos **AppCache** heredados como parte de su mecanismo de funcionamiento sin conexión en el navegador de PS4.

- No muevas ni aplanes las carpetas correspondientes a cada firmware.
- Los archivos y las rutas deben conservar su estructura para que los recursos puedan localizarse correctamente.
- Si se modifican archivos incluidos en la caché, es necesario actualizar los manifiestos correspondientes y sus hashes.
- Después de realizar cambios, se recomienda probar una instalación limpia de la caché desde el navegador de la consola.

## Compatibilidad y limitaciones

- Los recursos y la detección de firmware son específicos de cada ruta.
- No todas las herramientas están disponibles para todos los firmwares.
- El resultado de los exploits puede variar según la versión del sistema, la memoria disponible y el estado del navegador.
- La interfaz fue traducida y personalizada; los módulos de bajo nivel, los binarios y las cadenas técnicas de diagnóstico se conservaron para evitar alterar su comportamiento.
- La compatibilidad final debe comprobarse en una PS4 real. Una revisión estática del código no sustituye las pruebas en la consola.

La presencia de una ruta o herramienta en el sitio no garantiza que todos sus recursos funcionen en cualquier consola o configuración.

## Aviso legal y responsabilidad

MINIHOST es un proyecto independiente, no oficial y sin afiliación, asociación ni respaldo de **Sony Interactive Entertainment**.

El uso de exploits, payloads y herramientas de terceros puede provocar errores, bloqueos del sistema, pérdida de datos o comportamientos inesperados.

El usuario es responsable de las acciones realizadas mediante este host y de verificar la compatibilidad de cada herramienta con la versión de firmware de su consola.

El proyecto se proporciona **"TAL CUAL"**, sin garantías de funcionamiento, estabilidad o compatibilidad. Su utilización queda bajo responsabilidad de cada usuario.

Todos los nombres, marcas y derechos de autor pertenecen a sus respectivos propietarios.

## Créditos, atribución y licencias

MINIHOST incorpora y adapta recursos de proyectos independientes y herramientas desarrolladas por terceros. Los derechos de autor, licencias y atribuciones de cada componente pertenecen a sus respectivos autores.

**Proyecto de origen:** PSPULSE / PlayStation Pulse  
**Autor:** [BlackArch](https://t.me/sudoBlackArch)  
**Comunidad:** [PlayStation Pulse](https://t.me/PlayStation_Pulse)

El proyecto de origen solicita expresamente que los enlaces al autor y a la comunidad permanezcan en las páginas donde se utilicen sus materiales. Por ese motivo, se mantienen de forma discreta en los pies de página.

También se conservan los avisos de copyright y las licencias incluidas por los autores de los componentes de terceros, como PSFree y los módulos distribuidos bajo licencia GNU. No se eliminaron ni modificaron los payloads binarios.

La personalización de la interfaz y la organización de los recursos no implican la autoría de los componentes originales. Se mantienen los avisos y atribuciones exigidos por sus respectivas licencias.

## Sitio web

**[https://matheov9.github.io/minihost/](https://matheov9.github.io/minihost/)**
