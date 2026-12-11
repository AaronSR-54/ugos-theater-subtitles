<p align="center">
  <img src="assets/logo-512.png" width="120" alt="Logo de Teatro UGOS · Subtítulos">
</p>

<h1 align="center">Teatro UGOS · Subtítulos</h1>

<p align="center">
  Extensión de navegador para personalizar los subtítulos del reproductor web de <strong>Teatro</strong> de <strong>UGOS Pro</strong>.
</p>

<p align="center">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-3b82f6">
  <img alt="Sin permisos" src="https://img.shields.io/badge/permisos-ninguno-22c55e">
  <img alt="Licencia MIT" src="https://img.shields.io/badge/licencia-MIT-yellow">
</p>

![Panel de ajustes sobre el reproductor](docs/screenshot.png)

---

## Índice

- [Qué hace](#qué-hace)
- [Características](#características)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Uso](#uso)
- [Tipografías](#tipografías)
- [Solución de problemas](#solución-de-problemas)
- [Cómo funciona](#cómo-funciona)
- [Desarrollo](#desarrollo)
- [Publicar en la Chrome Web Store](#publicar-en-la-chrome-web-store)
- [Privacidad](#privacidad)
- [Aviso legal](#aviso-legal)
- [Licencia](#licencia)

---

## Qué hace

Teatro (la app de vídeo de UGOS Pro) permite elegir pistas de subtítulos, pero su
reproductor web no ofrece ajustes de aspecto. Esta extensión añade un botón **CC**
en el reproductor con un panel para cambiar:

- La tipografía.
- El tamaño, el grosor, la cursiva y el espaciado.
- El color del texto, el fondo y su transparencia.
- El contorno y la sombra.
- La altura y la alineación horizontal.

No modifica el NAS, los archivos de vídeo ni los subtítulos: solo aplica CSS en el
navegador. Los ajustes se guardan en el propio navegador.

![Reproductor con el botón CC](docs/screenshot-player.png)

## Características

- **Tipografías**: Sistema, Hanken Grotesk, Archivo, Noto Sans, Liberation Sans,
  Adwaita Sans, Georgia, Fraunces, Anton, Mono y **Personalizada**.
- **Tamaño** de 16 a 72 px.
- **Grosor** de normal a extra bold, **cursiva** y **espaciado** de letras.
- **Color** del texto y **fondo** con opacidad.
- **Contorno** con color propio y **sombra** para mejorar la legibilidad.
- **Altura** sobre el borde inferior y alineación **izquierda / centro / derecha**.
- **Vista previa en directo** dentro del panel.
- **Estilos rápidos**: Cine, Legible, Minimal y Grande.
- El botón **CC** sigue a la barra de reproducción: se oculta cuando la barra se
  oculta (también en pantalla completa) y reaparece al mover el ratón.
- Si el panel está abierto, el botón y el panel permanecen visibles.
- Funciona tanto en una ventana aparte como dentro del escritorio de UGOS (iframe).

## Requisitos

- Un NAS con **UGOS Pro** y la app **Teatro** instalada.
- Un navegador basado en Chromium: **Brave**, **Chrome**, **Edge**, **Vivaldi**,
  **Opera**, etc.
- Acceso a la interfaz web del NAS.
- Para instalar la extensión sin publicarla: activar el **modo de desarrollador**
  del navegador.

## Instalación

### 1. Descargar el repositorio

```bash
git clone https://github.com/AaronSR-54/teatro-ugos-subtitulos.git
cd teatro-ugos-subtitulos
```

Si no usas Git, descarga el ZIP desde GitHub y descomprímelo.

### 2. Cargar la extensión en el navegador

En **Brave**:

1. Abre `brave://extensions`.
2. Activa **Modo de desarrollador** (arriba a la derecha).
3. Pulsa **Cargar descomprimida**.
4. Selecciona la carpeta **`extension`** del repositorio, no la raíz:
   `teatro-ugos-subtitulos/extension`.

En **Chrome** es igual usando `chrome://extensions`. En **Edge**,
`edge://extensions`.

> La carpeta que debes seleccionar es la que contiene `manifest.json`:
>
> ```text
> teatro-ugos-subtitulos/
> └── extension/
>     ├── manifest.json
>     ├── content.js
>     └── icons/
> ```

### 3. Abrir Teatro y reproducir algo

Entra en la interfaz web de tu NAS, abre **Teatro**, reproduce un vídeo y mueve el
ratón para que aparezca la barra de reproducción. Verás el botón **CC** en la
esquina superior derecha, debajo de la X de la ventana.

### Actualizar

```bash
cd teatro-ugos-subtitulos
git pull
```

Después, en `brave://extensions`, pulsa **Recargar** en la extensión. Si has
cambiado de versión, comprueba que el número coincide con el de `manifest.json`.

## Uso

1. Reproduce un vídeo en Teatro.
2. Mueve el ratón para mostrar la barra de reproducción.
3. Pulsa el botón **CC** de la extensión (arriba a la derecha).
4. Ajusta el estilo. La vista previa del panel se actualiza al instante y el
   subtítulo real también.
5. Cierra el panel con **Cerrar** o haciendo clic fuera.

El botón **CC** de la extensión es distinto del icono **CC** nativo del
reproductor: el nativo elige la pista de subtítulos; el de la extensión cambia el
aspecto.

### Ajustes que se guardan

Todo se guarda en `localStorage` del navegador, bajo la clave
`ugosTeatroSubtitleStyleV2`. No se envía nada al NAS ni a Internet.

## Tipografías

La lista usa fuentes del sistema. Si una fuente no está instalada en el equipo, el
navegador usará la siguiente de la lista. En **Fuente → Personalizada…** puedes
escribir el nombre exacto de cualquier fuente instalada, por ejemplo:

```text
Fira Sans
Inter
IBM Plex Sans
```

En Linux puedes ver las fuentes disponibles con:

```bash
fc-list : family | sort -u
```

## Solución de problemas

### No aparece el botón CC

- Comprueba que estás **dentro del reproductor**, no en el escritorio de UGOS.
  En el escritorio el botón se oculta a propósito.
- Mueve el ratón: el botón sigue a la barra de reproducción y se oculta con ella.
- Recarga la extensión en `brave://extensions`.
- Recarga la pestaña del NAS con `F5`.
- Abre la consola del navegador (`F12`) y comprueba que no hay errores de la
  extensión.

### La extensión no aparece en la lista

Asegúrate de haber seleccionado la carpeta **`extension`**, la que contiene
`manifest.json`. Si seleccionas la raíz del repositorio, el navegador no encuentra
el manifest.

### El botón se solapa con algo

La posición del botón está en `extension/content.js`:

```js
host.style.cssText = 'position:fixed;top:58px;right:16px;z-index:2147483647;';
```

Cambia `top` o `right` y pulsa **Recargar** en la página de extensiones.

### Los subtítulos incrustados no cambian igual

La extensión funciona perfectamente con subtítulos **externos SRT/ASS** (los que
Teatro carga en su propia capa). En pistas **incrustadas** dentro del vídeo, el
navegador las pinta de forma nativa: tamaño, color y tipografía suelen funcionar,
pero la posición y la alineación pueden no responder en todos los navegadores.

### Una fuente no se aplica

No está instalada en ese equipo. Elige otra o usa **Personalizada** con el nombre
exacto. La lista de fuentes está en `extension/content.js`, en el array `FONTS`.

### La extensión desapareció después de mover la carpeta

Vuelve a cargarla desde la ruta nueva con **Cargar descomprimida**. Chrome guarda
la ruta de la carpeta, así que mover el proyecto rompe la instalación anterior.

## Cómo funciona

- `extension/manifest.json` declara un **content script** para las rutas del
  reproductor de Teatro.
- `extension/content.js` inyecta una hoja de estilo y crea un panel aislado en un
  **Shadow DOM** para que el CSS de UGOS no lo afecte.
- El estilo se aplica a `.current-subtitle-text` (subtítulos externos de Teatro) y
  a `video::cue` (pistas nativas).
- La visibilidad del botón se sincroniza con `.video-contorl`, la barra de
  reproducción del reproductor.
- No hay `background`, ni `permissions`, ni peticiones de red.

### Estructura del repositorio

```text
teatro-ugos-subtitulos/
├── extension/               # Extensión que se carga en el navegador
│   ├── manifest.json
│   ├── content.js
│   └── icons/
├── assets/                  # Logo original y PNG grande
├── docs/
│   ├── screenshot.png       # Captura con el panel abierto
│   ├── screenshot-player.png
│   └── demo/                # Página de demostración
├── scripts/
│   └── serve-demo.sh
├── README.md
├── CHANGELOG.md
├── LICENSE
└── .gitignore
```

## Desarrollo

No hay build ni dependencias: se edita `extension/content.js` y se recarga la
extensión.

### Demo local

El repositorio incluye una página que imita al reproductor para probar la
extensión sin necesidad de un NAS:

```bash
./scripts/serve-demo.sh
```

Abre `http://localhost:8899/web-video-player/` y pulsa el botón **CC**. La página
está en `docs/demo/web-video-player/index.html`.

### Probar cambios

1. Edita `extension/content.js` o `extension/manifest.json`.
2. En `brave://extensions`, pulsa **Recargar**.
3. Recarga la pestaña del reproductor o la demo.

### Publicar una versión

1. Sube el número de versión en `extension/manifest.json`.
2. Añade la entrada correspondiente en `CHANGELOG.md`.
3. Crea el ZIP con `manifest.json` en la raíz:

   ```bash
   cd extension
   zip -r ../teatro-ugos-subtitulos.zip .
   ```

4. Sube ese ZIP a la Chrome Web Store o distribúyelo manualmente.

## Publicar en la Chrome Web Store

Publicar no es obligatorio. Si quieres hacerlo:

- Cuenta de desarrollador: **5 USD una vez**, email verificado y 2FA.
- Ficha: icono 128×128, al menos una captura 1280×800 o 640×400, descripción y
  categoría.
- Política de privacidad pública: recomendable (y normalmente necesaria al usar
  content scripts).
- Revisión: entre unas horas y varios días; con permisos de host amplios puede
  alargarse.
- La extensión no recopila datos, no usa código remoto y no pide permisos, lo que
  facilita la revisión.

Para una instalación sencilla en varios equipos sin publicar en la store, también
puedes usar una lista **unlisted** (solo por enlace) o distribuir el ZIP.

## Privacidad

- No se recopilan datos personales.
- No se hacen peticiones de red.
- No se envía información al NAS ni a terceros.
- No se ejecuta código remoto.
- Solo se guarda la configuración de estilo en `localStorage` del navegador.

## Aviso legal

Proyecto **no oficial**. No está afiliado, asociado ni respaldado por UGREEN.
«UGOS», «UGOS Pro» y «Teatro» son marcas de sus respectivos propietarios y se usan
aquí únicamente para describir la compatibilidad.

## Licencia

[MIT](LICENSE) © 2026 Aarón Sanz Roca
