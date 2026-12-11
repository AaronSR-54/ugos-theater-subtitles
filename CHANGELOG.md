# Changelog

All notable changes to **UGOS Theater · Subtitles**.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.4.0] - 2026-12-11

### Added

- English and Spanish UI with an **EN / ES** switch in the panel header. The
  panel follows the browser language by default, the switch choice is saved, and
  `?ugos-lang=es` or `?ugos-lang=en` can force a language.
- English documentation, metadata and demo page.
- Migration from the old `ugosTeatroSubtitleStyleV*` storage keys.

### Changed

- Extension name is now **UGOS Theater · Subtitles**.
- Repository renamed to `ugos-theater-subtitles`.

## [1.3.2] - 2026-12-11

### Changed

- The CC button moved to `top: 58px` so it no longer overlaps the UGOS window
  close button.
- The panel adapts to the available player height.

## [1.3.1] - 2026-12-11

### Removed

- Help text below the panel buttons.

## [1.3.0] - 2026-12-11

### Added

- Font selector and custom font option.
- Weight, italic and letter spacing.
- Live preview.
- Quick presets: Cinema, Legible, Minimal and Large.
- Outline with custom color and shadow toggle.
- Left, center and right alignment.
- Extension icons.

### Changed

- Complete panel redesign.
- Settings migrated to the `ugosTheaterSubtitleStyleV2` key.

## [1.2.1] - 2026-12-11

### Fixed

- The CC button was always hidden because `.video-contorl` uses
  `position: fixed`, so `offsetParent` was `null`. It now checks `display`,
  `visibility` and `opacity`.

## [1.2.0] - 2026-12-11

### Added

- The CC button follows the playback bar and hides with it.
- The panel stays visible while it is open.

## [1.1.0] - 2026-12-11

### Added

- Content script also runs on `/desktop/*` to cover the embedded player.
- The button is hidden on the desktop when no player is present.

## [1.0.0] - 2026-12-11

### Added

- Initial version.
- Size, color, background and height settings for external subtitles.
- Shadow DOM panel and `localStorage` persistence.
