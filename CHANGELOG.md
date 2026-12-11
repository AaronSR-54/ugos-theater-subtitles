# Changelog

Todas las versiones relevantes de **Teatro UGOS · Subtítulos**.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el versionado [SemVer](https://semver.org/lang/es/).

## [1.3.2] - 2026-12-11

### Cambiado

- El botón CC se baja a `top: 58px` para no solaparse con la X de la ventana de
  UGOS.
- El panel se adapta a la altura disponible del reproductor.

## [1.3.1] - 2026-12-11

### Eliminado

- Texto de ayuda que aparecía debajo de los botones del panel.

## [1.3.0] - 2026-12-11

### Añadido

- Selector de tipografías y opción de fuente personalizada.
- Grosor, cursiva y espaciado de letras.
- Vista previa en directo.
- Estilos rápidos: Cine, Legible, Minimal y Grande.
- Contorno con color propio y control de sombra.
- Alineación horizontal izquierda, centro y derecha.
- Iconos de la extensión.

### Cambiado

- Rediseño completo del panel.
- Migración de la configuración anterior a la clave
  `ugosTeatroSubtitleStyleV2`.

## [1.2.1] - 2026-12-11

### Corregido

- El botón CC se ocultaba siempre porque `.video-contorl` usa `position: fixed` y
  `offsetParent` era `null`. Ahora se comprueba `display`, `visibility` y
  `opacity`.

## [1.2.0] - 2026-12-11

### Añadido

- El botón CC sigue a la barra de reproducción y se oculta con ella.
- El panel permanece visible mientras está abierto.

## [1.1.0] - 2026-12-11

### Añadido

- Content script también en `/desktop/*` para cubrir el reproductor embebido.
- El botón se oculta en el escritorio cuando no hay reproductor.

## [1.0.0] - 2026-12-11

### Añadido

- Versión inicial.
- Ajustes de tamaño, color, fondo y altura de los subtítulos externos.
- Panel en Shadow DOM y persistencia en `localStorage`.
