# Desktop Companion

A lightweight, popup-first 2D desktop companion built with **Tauri 2**, **Rust**, and **TypeScript**.

> This repository is being rebuilt as a cross-platform desktop companion. The previous Flutter mobile application is intentionally not part of this clean rewrite.

## MVP direction

- A small character popup that can appear above other desktop applications.
- Transparent, frameless, always-on-top window.
- Show/hide from the system tray.
- Lightweight frontend with no framework runtime.
- Local-first; no account, cloud sync, habit tracker, or browser extension in the MVP.
- Windows, macOS, and Linux are targets, with platform-specific behavior documented as support is validated.

## Technology

- Tauri 2 for the desktop shell and OS integration.
- Rust for window lifecycle and native commands.
- TypeScript + Vite for the UI.
- Plain CSS and SVG/CSS character artwork for the initial placeholder.

## Development

Prerequisites: Node.js (LTS), npm, Rust stable, and the platform dependencies required by Tauri 2.

```bash
npm install
npm run tauri dev
```

Build a distributable bundle:

```bash
npm run tauri build
```

## Popup behavior

The app opens as a compact popup. The character can be dismissed using the close control or hidden from the tray. The tray menu can show it again. This first foundation uses a simple placeholder character; sprite animation and richer interactions will be added in later iterations.

## Resource principles

- No polling loop or background network requests.
- No bundled Chromium runtime; Tauri uses the platform WebView.
- Keep the UI and window count minimal.
- Measure idle RAM and CPU on each supported OS before making performance claims.

## Platform notes

- **Windows:** transparent and always-on-top windows are supported by the desktop shell; validate behavior on supported Windows versions.
- **macOS:** transparent windows and activation behavior need native testing and may require platform-specific configuration.
- **Linux:** behavior depends on the window manager/compositor; Wayland and X11 must be tested separately.

## Project status

This is the initial desktop foundation, not a finished companion. Cross-platform packaging, automated UI tests, accessibility, and measured resource benchmarks remain follow-up work.
