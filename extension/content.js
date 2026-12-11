/* UGOS Theater · Subtitles
 * Style panel for the UGOS Theater web player.
 */
(() => {
  'use strict';

  const STORAGE_KEY = 'ugosTheaterSubtitleStyleV2';
  const LEGACY_STORAGE_KEYS = ['ugosTeatroSubtitleStyleV2', 'ugosTeatroSubtitleStyleV1'];
  const LANG_STORAGE_KEY = 'ugosTheaterSubtitleLang';

  const DEFAULTS = Object.freeze({
    size: 34,
    color: '#ffffff',
    background: 0,
    bottom: 80,
    font: 'system',
    customFont: '',
    weight: '700',
    italic: false,
    letterSpacing: 0,
    outline: true,
    outlineColor: '#000000',
    shadow: true,
    align: 'center',
    forceColor: false
  });

  const FONTS = [
    { id: 'system', label: 'System', stack: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' },
    { id: 'hanken', label: 'Hanken Grotesk', stack: '"Hanken Grotesk", system-ui, sans-serif' },
    { id: 'archivo', label: 'Archivo', stack: 'Archivo, "Hanken Grotesk", system-ui, sans-serif' },
    { id: 'noto', label: 'Noto Sans', stack: '"Noto Sans", system-ui, sans-serif' },
    { id: 'liberation', label: 'Liberation Sans', stack: '"Liberation Sans", Arial, sans-serif' },
    { id: 'adwaita', label: 'Adwaita Sans', stack: '"Adwaita Sans", system-ui, sans-serif' },
    { id: 'serif', label: 'Georgia', stack: 'Georgia, "Liberation Serif", "Times New Roman", serif' },
    { id: 'fraunces', label: 'Fraunces', stack: 'Fraunces, Georgia, serif' },
    { id: 'anton', label: 'Anton', stack: 'Anton, Impact, sans-serif' },
    { id: 'mono', label: 'Mono', stack: '"JetBrainsMono NF", "Cascadia Mono", Consolas, "Liberation Mono", monospace' }
  ];

  const PRESETS = {
    cine: { font: 'hanken', size: 36, weight: '600', italic: false, letterSpacing: 0, background: 0.35, bottom: 90, outline: true, shadow: true, align: 'center' },
    legible: { font: 'noto', size: 42, weight: '700', italic: false, letterSpacing: 0, background: 0.55, bottom: 100, outline: true, shadow: true, align: 'center' },
    minimal: { font: 'system', size: 30, weight: '500', italic: false, letterSpacing: 0, background: 0, bottom: 70, outline: false, shadow: true, align: 'center' },
    grande: { font: 'archivo', size: 52, weight: '700', italic: false, letterSpacing: 0, background: 0.25, bottom: 110, outline: true, shadow: true, align: 'center' }
  };

  const I18N = {
    es: {
      panelTitle: 'Estilo de subtítulos',
      title: 'Subtítulos',
      subtitle: 'UGOS Theater',
      close: 'Cerrar',
      preview: 'Así se verán tus subtítulos',
      presetCine: 'Cine',
      presetLegible: 'Legible',
      presetMinimal: 'Minimal',
      presetGrande: 'Grande',
      typography: 'Tipografía',
      font: 'Fuente',
      fontSystem: 'Sistema',
      custom: 'Personalizada…',
      customFont: 'Nombre de la fuente',
      customPlaceholder: 'Ej.: Fira Sans, Inter…',
      size: 'Tamaño',
      weight: 'Grosor',
      weight400: 'Normal',
      weight500: 'Media',
      weight600: 'Semibold',
      weight700: 'Bold',
      weight800: 'Extra bold',
      italic: 'Cursiva',
      spacing: 'Espaciado',
      colorSection: 'Color y legibilidad',
      textColor: 'Color del texto',
      background: 'Fondo',
      outline: 'Contorno',
      shadow: 'Sombra',
      forceColor: 'Forzar color en ASS',
      outlineColor: 'Color del contorno',
      position: 'Posición',
      height: 'Altura',
      alignLabel: 'Alineación horizontal',
      left: 'Izquierda',
      center: 'Centro',
      right: 'Derecha',
      reset: 'Restablecer',
      closeBtn: 'Cerrar'
    },
    en: {
      panelTitle: 'Subtitle style',
      title: 'Subtitles',
      subtitle: 'UGOS Theater',
      close: 'Close',
      preview: 'This is how your subtitles will look',
      presetCine: 'Cinema',
      presetLegible: 'Legible',
      presetMinimal: 'Minimal',
      presetGrande: 'Large',
      typography: 'Typography',
      font: 'Font',
      fontSystem: 'System',
      custom: 'Custom…',
      customFont: 'Font name',
      customPlaceholder: 'e.g. Fira Sans, Inter…',
      size: 'Size',
      weight: 'Weight',
      weight400: 'Normal',
      weight500: 'Medium',
      weight600: 'Semibold',
      weight700: 'Bold',
      weight800: 'Extra bold',
      italic: 'Italic',
      spacing: 'Spacing',
      colorSection: 'Color & readability',
      textColor: 'Text color',
      background: 'Background',
      outline: 'Outline',
      shadow: 'Shadow',
      forceColor: 'Force color on ASS',
      outlineColor: 'Outline color',
      position: 'Position',
      height: 'Height',
      alignLabel: 'Horizontal alignment',
      left: 'Left',
      center: 'Center',
      right: 'Right',
      reset: 'Reset',
      closeBtn: 'Close'
    }
  };

  const getLang = () => {
    const forced = new URLSearchParams(location.search).get('ugos-lang');
    if (forced === 'es' || forced === 'en') return forced;
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'es' || saved === 'en') return saved;
    } catch {
      /* storage unavailable */
    }
    return (navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en';
  };

  let lang = getLang();
  let t = I18N[lang];

  const migrate = (saved) => {
    const merged = { ...DEFAULTS, ...saved };
    if (saved && saved.bold !== undefined && saved.weight === undefined) {
      merged.weight = saved.bold ? '700' : '400';
    }
    delete merged.bold;
    return merged;
  };

  const loadConfig = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (raw) return migrate(raw);
      // Migration from previous keys.
      for (const key of LEGACY_STORAGE_KEYS) {
        const old = JSON.parse(localStorage.getItem(key) || 'null');
        if (old) return migrate(old);
      }
    } catch {
      /* ignore corrupted settings */
    }
    return { ...DEFAULTS };
  };

  let config = loadConfig();

  const fontStack = () => {
    if (config.font === 'custom') {
      const safe = String(config.customFont || '').replace(/[;{}]/g, '').trim();
      if (!safe) return FONTS[0].stack;
      return /[,"]/.test(safe) ? safe : `"${safe}", system-ui, sans-serif`;
    }
    const font = FONTS.find((item) => item.id === config.font) || FONTS[0];
    return font.stack;
  };

  const buildShadow = (scale = 1) => {
    const parts = [];
    if (config.outline) {
      const radius = Math.max(1, Math.round(config.size * 0.045 * scale));
      const color = config.outlineColor;
      const dirs = [
        [-radius, -radius], [0, -radius], [radius, -radius],
        [-radius, 0], [radius, 0],
        [-radius, radius], [0, radius], [radius, radius]
      ];
      for (const [x, y] of dirs) parts.push(`${x}px ${y}px 0 ${color}`);
    }
    if (config.shadow) parts.push('0 2px 6px rgba(0, 0, 0, .85)');
    return parts.length ? parts.join(', ') : 'none';
  };

  const alignCss = () => {
    if (config.align === 'left') {
      return 'left: 4% !important; right: auto !important; transform: none !important; text-align: left !important;';
    }
    if (config.align === 'right') {
      return 'left: auto !important; right: 4% !important; transform: none !important; text-align: right !important;';
    }
    return 'left: 50% !important; right: auto !important; transform: translateX(-50%) !important; text-align: center !important;';
  };

  // ---------- Player styles ----------
  const style = document.createElement('style');
  style.id = 'ugos-theater-subtitle-style';
  (document.head || document.documentElement).appendChild(style);

  const buildCss = () => {
    const background = `rgba(0, 0, 0, ${config.background})`;
    const raise = `${Math.max(0, config.bottom - 40)}px`;
    const forceColor = config.forceColor
      ? `.current-subtitle-text, .current-subtitle-text * { color: ${config.color} !important; }`
      : '';

    return `
      /* External subtitles (SRT/ASS): the player's own overlay */
      .current-subtitle-text {
        font-family: ${fontStack()} !important;
        font-size: ${config.size}px !important;
        font-weight: ${config.weight} !important;
        font-style: ${config.italic ? 'italic' : 'normal'} !important;
        letter-spacing: ${config.letterSpacing}px !important;
        color: ${config.color} !important;
        bottom: ${config.bottom}px !important;
        line-height: 1.35 !important;
        text-shadow: ${buildShadow()} !important;
        ${alignCss()}
        width: auto !important;
        max-width: 90% !important;
        padding: 8px 18px !important;
        border-radius: 8px !important;
        background: ${background} !important;
      }
      ${forceColor}

      /* Embedded subtitles / native VTT cues */
      video::cue {
        font-family: ${fontStack()} !important;
        font-size: ${config.size}px !important;
        font-weight: ${config.weight} !important;
        font-style: ${config.italic ? 'italic' : 'normal'} !important;
        color: ${config.color} !important;
        background-color: ${background} !important;
        text-shadow: ${buildShadow()} !important;
      }
      video::-webkit-media-text-track-container {
        transform: translateY(-${raise}) !important;
      }
    `;
  };

  const applyStyles = () => {
    style.textContent = buildCss();
  };

  const saveConfig = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      /* storage unavailable */
    }
  };

  // ---------- Panel ----------
  const host = document.createElement('div');
  host.id = 'ugos-theater-subtitle-ui';
  host.style.cssText = 'position:fixed;top:58px;right:16px;z-index:2147483647;';
  const root = host.attachShadow({ mode: 'open' });

  const fontOptions = FONTS.map((font) =>
    `<option value="${font.id}"${font.id === 'system' ? ' data-i18n="fontSystem"' : ''}>${font.id === 'system' ? t.fontSystem : font.label}</option>`
  ).join('');

  root.innerHTML = `
    <style>
      :host { color-scheme: dark; }
      * { box-sizing: border-box; }
      [hidden] { display: none !important; }
      .wrap {
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
        color: #eef1f5;
        font-size: 12.5px;
      }
      .toggle {
        position: relative;
        width: 42px; height: 42px; margin-left: auto;
        display: flex; align-items: center; justify-content: center;
        border-radius: 12px;
        border: 1px solid rgba(255,255,255,.3);
        background: rgba(12,14,18,.62);
        color: #fff; font: 700 13px/1 system-ui, sans-serif;
        letter-spacing: .4px; cursor: pointer;
        backdrop-filter: blur(8px);
        box-shadow: 0 4px 18px rgba(0,0,0,.4);
        opacity: .62; transition: opacity .15s, background .15s, border-color .15s, transform .15s;
      }
      .toggle:hover { opacity: 1; background: rgba(12,14,18,.88); border-color: rgba(122,178,255,.7); transform: translateY(-1px); }
      .toggle .dot {
        position: absolute; right: 7px; bottom: 7px;
        width: 5px; height: 5px; border-radius: 50%;
        background: #7ab2ff; box-shadow: 0 0 6px #7ab2ff;
      }
      .panel {
        width: 286px;
        max-height: min(calc(100vh - 130px), 760px);
        margin-top: 10px;
        display: flex; flex-direction: column;
        border-radius: 16px;
        border: 1px solid rgba(255,255,255,.14);
        background: rgba(19,21,26,.96);
        box-shadow: 0 18px 50px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.06);
        backdrop-filter: blur(14px);
        overflow: hidden;
      }
      .panel[hidden] { display: none; }
      .head {
        display: flex; align-items: center; gap: 10px;
        padding: 13px 14px 11px;
        border-bottom: 1px solid rgba(255,255,255,.07);
      }
      .brand { display: flex; align-items: center; gap: 9px; min-width: 0; flex: 1; }
      .logo {
        width: 30px; height: 30px; flex: 0 0 30px;
        display: flex; align-items: center; justify-content: center;
        border-radius: 9px;
        background: linear-gradient(135deg, #3b82f6, #8b5cf6);
        color: #fff; font-weight: 700; font-size: 13px;
        box-shadow: 0 3px 12px rgba(59,130,246,.35);
      }
      .brand strong { display: block; font-size: 13px; font-weight: 650; letter-spacing: .1px; }
      .brand small { display: block; margin-top: 1px; color: #8d95a3; font-size: 10px; }
      .icon-btn {
        width: 26px; height: 26px; flex: 0 0 26px;
        display: flex; align-items: center; justify-content: center;
        border: 1px solid transparent; border-radius: 7px;
        background: transparent; color: #9aa2b1;
        font: 400 18px/1 system-ui, sans-serif; cursor: pointer;
      }
      .icon-btn:hover { background: rgba(255,255,255,.08); color: #fff; }

      .lang-switch {
        display: flex; gap: 2px; padding: 2px; margin-right: 2px;
        border-radius: 7px;
        border: 1px solid rgba(255,255,255,.1);
        background: rgba(255,255,255,.04);
      }
      .lang-switch button {
        width: 26px; height: 22px;
        border: 0; border-radius: 5px;
        background: transparent; color: #8d95a3;
        font: 600 9.5px system-ui, sans-serif; letter-spacing: .3px;
        cursor: pointer;
      }
      .lang-switch button:hover { color: #fff; }
      .lang-switch button.active { background: rgba(59,130,246,.24); color: #b7d2ff; }

      .preview {
        padding: 12px 14px 10px;
      }
      .scene {
        position: relative;
        height: 88px;
        border-radius: 10px;
        overflow: hidden;
        border: 1px solid rgba(255,255,255,.09);
        background:
          radial-gradient(circle at 28% 32%, rgba(90,140,210,.55), transparent 46%),
          radial-gradient(circle at 78% 70%, rgba(180,90,120,.32), transparent 40%),
          linear-gradient(160deg, #1a2332 0%, #10141c 55%, #090b10 100%);
        display: flex; align-items: flex-end;
      }
      .scene::after {
        content: "";
        position: absolute; inset: 0;
        background: linear-gradient(to top, rgba(0,0,0,.55), transparent 62%);
        pointer-events: none;
      }
      .preview-text {
        position: relative; z-index: 1;
        width: 100%;
        padding: 7px 10px;
        line-height: 1.3;
        word-break: normal;
        transition: color .15s, background .15s;
      }

      .scroll {
        flex: 1 1 auto;
        min-height: 0;
        overflow-y: auto; overscroll-behavior: contain;
        padding: 2px 14px 10px;
      }
      .scroll::-webkit-scrollbar { width: 7px; }
      .scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,.16); border-radius: 10px; }
      .scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,.26); }
      .scroll::-webkit-scrollbar-track { background: transparent; }

      .group { padding: 11px 0; border-bottom: 1px solid rgba(255,255,255,.065); }
      .group:last-child { border-bottom: 0; }
      .group h3 {
        margin: 0 0 9px;
        color: #8d95a3; font-size: 10px; font-weight: 650;
        letter-spacing: .85px; text-transform: uppercase;
      }
      .field { display: block; margin-bottom: 9px; }
      .field > span { display: block; margin-bottom: 4px; color: #b9c0cb; }
      .row {
        display: flex; align-items: baseline; justify-content: space-between;
        margin: 7px 0 3px; color: #b9c0cb;
      }
      .row output { color: #7ab2ff; font-variant-numeric: tabular-nums; font-size: 11px; }
      .row:first-child { margin-top: 0; }

      select, input[type="text"] {
        width: 100%; height: 31px; padding: 0 9px;
        border-radius: 8px;
        border: 1px solid rgba(255,255,255,.15);
        background-color: rgba(255,255,255,.055);
        color: #eef1f5; font: 400 12.5px/1 system-ui, sans-serif;
        outline: none;
        transition: border-color .15s, background .15s;
      }
      select {
        appearance: none;
        background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%238d95a3' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 9px center;
        padding-right: 26px;
      }
      select:focus, input[type="text"]:focus { border-color: rgba(122,178,255,.75); background-color: rgba(122,178,255,.07); }
      select option { background: #1b1e24; color: #eef1f5; }

      input[type="range"] {
        width: 100%; height: 16px; margin: 0;
        appearance: none; background: transparent; cursor: pointer;
      }
      input[type="range"]::-webkit-slider-runnable-track {
        height: 4px; border-radius: 4px;
        background: linear-gradient(to right, #3b82f6 var(--fill, 50%), rgba(255,255,255,.14) var(--fill, 50%));
      }
      input[type="range"]::-webkit-slider-thumb {
        appearance: none; width: 14px; height: 14px; margin-top: -5px;
        border-radius: 50%; background: #fff;
        border: 2px solid #3b82f6;
        box-shadow: 0 1px 4px rgba(0,0,0,.5);
      }
      input[type="range"]::-moz-range-track { height: 4px; border-radius: 4px; background: rgba(255,255,255,.14); }
      input[type="range"]::-moz-range-progress { height: 4px; border-radius: 4px; background: #3b82f6; }
      input[type="range"]::-moz-range-thumb {
        width: 12px; height: 12px; border-radius: 50%;
        background: #fff; border: 2px solid #3b82f6;
      }

      .two { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; align-items: end; }
      .two .field { margin-bottom: 0; }
      .checks { display: flex; flex-wrap: wrap; gap: 12px; margin: 9px 0; }
      .check { display: flex; align-items: center; gap: 7px; color: #b9c0cb; cursor: pointer; user-select: none; }
      .check input { width: 14px; height: 14px; margin: 0; accent-color: #3b82f6; }

      .color-row {
        display: flex; align-items: center; gap: 10px;
        margin: 8px 0 4px; padding: 7px 9px;
        border-radius: 9px;
        border: 1px solid rgba(255,255,255,.1);
        background: rgba(255,255,255,.035);
      }
      .color-row.hidden { display: none; }
      .color-row input[type="color"] {
        width: 30px; height: 30px; flex: 0 0 30px; padding: 0;
        border: 1px solid rgba(255,255,255,.18); border-radius: 8px;
        background: transparent; cursor: pointer;
      }
      .color-row input[type="color"]::-webkit-color-swatch-wrapper { padding: 2px; }
      .color-row input[type="color"]::-webkit-color-swatch { border: 0; border-radius: 5px; }
      .color-row div { min-width: 0; }
      .color-row span { display: block; color: #b9c0cb; }
      .color-row code { display: block; margin-top: 1px; color: #7ab2ff; font-size: 11px; }

      .segmented {
        display: grid; grid-template-columns: repeat(3, 1fr);
        gap: 3px; margin-top: 9px; padding: 3px;
        border-radius: 9px;
        border: 1px solid rgba(255,255,255,.1);
        background: rgba(255,255,255,.035);
      }
      .segmented button {
        height: 27px; border: 0; border-radius: 6px;
        background: transparent; color: #a5adba;
        font: 500 11px system-ui, sans-serif; cursor: pointer;
        transition: background .15s, color .15s;
      }
      .segmented button:hover { color: #fff; background: rgba(255,255,255,.06); }
      .segmented button.active { background: rgba(59,130,246,.22); color: #9cc4ff; }

      .presets { display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px; }
      .presets.quick { display: flex; gap: 6px; padding: 0 14px 10px; }
      .presets.quick button { flex: 1; height: 28px; font-size: 10.5px; }
      .presets button {
        height: 32px; border-radius: 8px;
        border: 1px solid rgba(255,255,255,.13);
        background: rgba(255,255,255,.045);
        color: #d6dbe4; font: 500 11.5px system-ui, sans-serif;
        cursor: pointer; transition: background .15s, border-color .15s, transform .15s;
      }
      .presets button:hover { background: rgba(122,178,255,.12); border-color: rgba(122,178,255,.45); transform: translateY(-1px); }
      .presets button:active { transform: translateY(0); }

      .foot {
        display: flex; gap: 8px;
        padding: 11px 14px 9px;
        border-top: 1px solid rgba(255,255,255,.07);
        background: rgba(12,14,18,.35);
      }
      .foot button {
        flex: 1; height: 31px; border-radius: 8px; cursor: pointer;
        border: 1px solid rgba(255,255,255,.16);
        background: rgba(255,255,255,.055);
        color: #dfe4ec; font: 500 11.5px system-ui, sans-serif;
        transition: background .15s;
      }
      .foot button:hover { background: rgba(255,255,255,.11); }
      .foot button.primary { background: rgba(59,130,246,.2); border-color: rgba(59,130,246,.45); color: #b7d2ff; }
      .foot button.primary:hover { background: rgba(59,130,246,.3); }
    </style>
    <div class="wrap">
      <button class="toggle" type="button" title="${t.panelTitle}" aria-label="${t.panelTitle}" data-i18n-title="panelTitle" data-i18n-aria="panelTitle">
        CC<span class="dot"></span>
      </button>
      <section class="panel" hidden>
        <header class="head">
          <div class="brand">
            <span class="logo">Aa</span>
            <div><strong data-i18n="title">${t.title}</strong><small data-i18n="subtitle">${t.subtitle}</small></div>
          </div>
          <div class="lang-switch" role="group" aria-label="Language">
            <button type="button" data-lang="en">EN</button>
            <button type="button" data-lang="es">ES</button>
          </div>
          <button class="icon-btn close-top" type="button" title="${t.close}" data-i18n-title="close">×</button>
        </header>

        <div class="preview">
          <div class="scene">
            <div class="preview-text" id="previewText" data-i18n="preview">${t.preview}</div>
          </div>
        </div>

        <div class="presets quick">
          <button data-preset="cine" type="button" data-i18n="presetCine">${t.presetCine}</button>
          <button data-preset="legible" type="button" data-i18n="presetLegible">${t.presetLegible}</button>
          <button data-preset="minimal" type="button" data-i18n="presetMinimal">${t.presetMinimal}</button>
          <button data-preset="grande" type="button" data-i18n="presetGrande">${t.presetGrande}</button>
        </div>

        <div class="scroll">
          <section class="group">
            <h3 data-i18n="typography">${t.typography}</h3>
            <label class="field">
              <span data-i18n="font">${t.font}</span>
              <select id="font">${fontOptions}<option value="custom" data-i18n="custom">${t.custom}</option></select>
            </label>
            <label class="field" id="customWrap" hidden>
              <span data-i18n="customFont">${t.customFont}</span>
              <input id="customFont" type="text" placeholder="${t.customPlaceholder}" data-i18n-placeholder="customPlaceholder" autocomplete="off" spellcheck="false">
            </label>
            <div class="row"><span data-i18n="size">${t.size}</span><output id="v-size"></output></div>
            <input id="size" type="range" min="16" max="72" step="1">
            <div class="two">
              <label class="field">
                <span data-i18n="weight">${t.weight}</span>
                <select id="weight">
                  <option value="400" data-i18n="weight400">${t.weight400}</option>
                  <option value="500" data-i18n="weight500">${t.weight500}</option>
                  <option value="600" data-i18n="weight600">${t.weight600}</option>
                  <option value="700" data-i18n="weight700">${t.weight700}</option>
                  <option value="800" data-i18n="weight800">${t.weight800}</option>
                </select>
              </label>
              <label class="check" style="margin-bottom:7px"><input id="italic" type="checkbox"> <span data-i18n="italic">${t.italic}</span></label>
            </div>
            <div class="row"><span data-i18n="spacing">${t.spacing}</span><output id="v-letterSpacing"></output></div>
            <input id="letterSpacing" type="range" min="-1" max="4" step="0.5">
          </section>

          <section class="group">
            <h3 data-i18n="colorSection">${t.colorSection}</h3>
            <div class="color-row">
              <input id="color" type="color">
              <div><span data-i18n="textColor">${t.textColor}</span><code id="v-color"></code></div>
            </div>
            <div class="row"><span data-i18n="background">${t.background}</span><output id="v-background"></output></div>
            <input id="background" type="range" min="0" max="0.95" step="0.05">
            <div class="checks">
              <label class="check"><input id="outline" type="checkbox"> <span data-i18n="outline">${t.outline}</span></label>
              <label class="check"><input id="shadow" type="checkbox"> <span data-i18n="shadow">${t.shadow}</span></label>
              <label class="check"><input id="forceColor" type="checkbox"> <span data-i18n="forceColor">${t.forceColor}</span></label>
            </div>
            <div class="color-row" id="outlineColorRow">
              <input id="outlineColor" type="color">
              <div><span data-i18n="outlineColor">${t.outlineColor}</span><code id="v-outlineColor"></code></div>
            </div>
          </section>

          <section class="group">
            <h3 data-i18n="position">${t.position}</h3>
            <div class="row"><span data-i18n="height">${t.height}</span><output id="v-bottom"></output></div>
            <input id="bottom" type="range" min="0" max="260" step="5">
            <div class="segmented" role="group" aria-label="${t.alignLabel}" data-i18n-aria="alignLabel">
              <button data-align="left" type="button" data-i18n="left">${t.left}</button>
              <button data-align="center" type="button" data-i18n="center">${t.center}</button>
              <button data-align="right" type="button" data-i18n="right">${t.right}</button>
            </div>
          </section>
        </div>

        <footer class="foot">
          <button id="reset" type="button" data-i18n="reset">${t.reset}</button>
          <button id="close" class="primary" type="button" data-i18n="closeBtn">${t.closeBtn}</button>
        </footer>
      </section>
    </div>
  `;

  const $ = (selector) => root.querySelector(selector);
  const panel = $('.panel');
  const toggle = $('.toggle');

  const inputs = {
    size: $('#size'),
    color: $('#color'),
    background: $('#background'),
    bottom: $('#bottom'),
    font: $('#font'),
    customFont: $('#customFont'),
    weight: $('#weight'),
    italic: $('#italic'),
    letterSpacing: $('#letterSpacing'),
    outline: $('#outline'),
    outlineColor: $('#outlineColor'),
    shadow: $('#shadow'),
    forceColor: $('#forceColor')
  };

  const applyLanguage = () => {
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t[el.dataset.i18n];
    });
    root.querySelectorAll('[data-i18n-title]').forEach((el) => {
      el.title = t[el.dataset.i18nTitle];
    });
    root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', t[el.dataset.i18nAria]);
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t[el.dataset.i18nPlaceholder];
    });
    root.querySelectorAll('.lang-switch button').forEach((el) => {
      el.classList.toggle('active', el.dataset.lang === lang);
    });
  };

  root.querySelectorAll('.lang-switch button').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.lang === lang) return;
      lang = button.dataset.lang;
      t = I18N[lang];
      try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        /* storage unavailable */
      }
      applyLanguage();
    });
  });

  const setFill = (input) => {
    const min = Number(input.min);
    const max = Number(input.max);
    const value = Number(input.value);
    const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;
    input.style.setProperty('--fill', `${pct}%`);
  };

  const syncUi = () => {
    inputs.size.value = config.size;
    inputs.color.value = config.color;
    inputs.background.value = config.background;
    inputs.bottom.value = config.bottom;
    inputs.font.value = config.font;
    inputs.customFont.value = config.customFont;
    inputs.weight.value = config.weight;
    inputs.italic.checked = config.italic;
    inputs.letterSpacing.value = config.letterSpacing;
    inputs.outline.checked = config.outline;
    inputs.outlineColor.value = config.outlineColor;
    inputs.shadow.checked = config.shadow;
    inputs.forceColor.checked = config.forceColor;

    $('#customWrap').hidden = config.font !== 'custom';
    $('#outlineColorRow').classList.toggle('hidden', !config.outline);

    $('#v-size').textContent = `${config.size} px`;
    $('#v-background').textContent = `${Math.round(config.background * 100)} %`;
    $('#v-bottom').textContent = `${config.bottom} px`;
    $('#v-letterSpacing').textContent = `${config.letterSpacing} px`;
    $('#v-color').textContent = config.color.toUpperCase();
    $('#v-outlineColor').textContent = config.outlineColor.toUpperCase();

    for (const input of [inputs.size, inputs.background, inputs.bottom, inputs.letterSpacing]) {
      setFill(input);
    }

    root.querySelectorAll('.segmented button').forEach((button) => {
      button.classList.toggle('active', button.dataset.align === config.align);
    });

    updatePreview();
  };

  const updatePreview = () => {
    const preview = $('#previewText');
    const previewSize = Math.max(11, Math.round(config.size * 0.42));
    preview.style.fontFamily = fontStack();
    preview.style.fontSize = `${previewSize}px`;
    preview.style.fontWeight = config.weight;
    preview.style.fontStyle = config.italic ? 'italic' : 'normal';
    preview.style.letterSpacing = `${config.letterSpacing}px`;
    preview.style.color = config.color;
    preview.style.textShadow = buildShadow(0.5);
    preview.style.background = `rgba(0, 0, 0, ${config.background})`;
    preview.style.textAlign = config.align;
  };

  const update = () => {
    applyStyles();
    saveConfig();
    syncUi();
  };

  const bindRange = (input, key) => {
    input.addEventListener('input', () => {
      config[key] = Number(input.value);
      update();
    });
  };

  bindRange(inputs.size, 'size');
  bindRange(inputs.background, 'background');
  bindRange(inputs.bottom, 'bottom');
  bindRange(inputs.letterSpacing, 'letterSpacing');

  inputs.color.addEventListener('input', () => {
    config.color = inputs.color.value;
    update();
  });

  inputs.outlineColor.addEventListener('input', () => {
    config.outlineColor = inputs.outlineColor.value;
    update();
  });

  inputs.font.addEventListener('change', () => {
    config.font = inputs.font.value;
    update();
    if (config.font === 'custom') {
      inputs.customFont.focus();
    }
  });

  inputs.customFont.addEventListener('input', () => {
    config.customFont = inputs.customFont.value;
    update();
  });

  inputs.weight.addEventListener('change', () => {
    config.weight = inputs.weight.value;
    update();
  });

  inputs.italic.addEventListener('change', () => {
    config.italic = inputs.italic.checked;
    update();
  });

  inputs.outline.addEventListener('change', () => {
    config.outline = inputs.outline.checked;
    update();
  });

  inputs.shadow.addEventListener('change', () => {
    config.shadow = inputs.shadow.checked;
    update();
  });

  inputs.forceColor.addEventListener('change', () => {
    config.forceColor = inputs.forceColor.checked;
    update();
  });

  root.querySelectorAll('.segmented button').forEach((button) => {
    button.addEventListener('click', () => {
      config.align = button.dataset.align;
      update();
    });
  });

  root.querySelectorAll('.presets button').forEach((button) => {
    button.addEventListener('click', () => {
      config = { ...config, ...PRESETS[button.dataset.preset] };
      update();
    });
  });

  $('#reset').addEventListener('click', () => {
    config = { ...DEFAULTS };
    update();
  });

  const setPanelOpen = (open) => {
    panel.hidden = !open;
    syncVisibility();
  };

  toggle.addEventListener('click', () => {
    setPanelOpen(panel.hidden);
  });

  $('#close').addEventListener('click', () => setPanelOpen(false));
  $('.close-top').addEventListener('click', () => setPanelOpen(false));

  // Close when clicking outside the panel (but not when clicking the player).
  document.addEventListener('pointerdown', (event) => {
    if (panel.hidden) return;
    if (event.composedPath().includes(host)) return;
    setPanelOpen(false);
  }, true);

  // Keep panel controls from triggering player shortcuts.
  for (const type of ['pointerdown', 'mousedown', 'click', 'dblclick', 'keydown', 'wheel']) {
    host.addEventListener(type, (event) => event.stopPropagation());
  }

  const mount = () => {
    if (!host.isConnected) {
      (document.body || document.documentElement).appendChild(host);
    }
  };

  const isPlayerUrl = /\/web-video-player\//.test(location.pathname);
  const playerPresent = () =>
    isPlayerUrl || !!document.querySelector('.video-container, .current-subtitle-text');

  const controlsVisible = () => {
    const controls = document.querySelector('.video-contorl');
    if (!controls) return true;
    const style = getComputedStyle(controls);
    // Note: .video-contorl is position:fixed, so offsetParent is always null.
    return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0';
  };

  const syncVisibility = () => {
    // Keep the button visible while the panel is open, even if the player hides its bar.
    const visible = playerPresent() && (!panel.hidden || controlsVisible());
    host.style.display = visible ? '' : 'none';
    if (visible && !host.isConnected) mount();
  };

  applyStyles();
  syncUi();
  applyLanguage();
  mount();
  syncVisibility();

  setInterval(syncVisibility, 250);

  // In the player, fullscreen applies to <html>, so the panel stays visible.
  document.addEventListener('fullscreenchange', () => {
    const fs = document.fullscreenElement;
    if (fs && fs !== document.documentElement) {
      fs.appendChild(host);
    } else {
      mount();
    }
  });
})();
