# Project Ariadne

Bambu Lab A1 Mini + AMS Lite + PlateCycler C1M 3D printing pipeline for Home Assistant + Hyperion.

## Components

- **validator** — Mesh validation, AMS mismatch guard, PETG moisture tracking, PlateCycler C1M counter & G-code macro guard
- **slicer** — Headless OrcaSlicer/Bambu Studio CLI wrapper
- **dispatcher** — LAN FTPS/MQTT print dispatch + Inbox→Done archiver + offline fallback
- **wyze** — Wyze camera preflight, 2-frame debounce watcher, mute/cooldown
- **ha-package** — Home Assistant package YAML (sensors, input_booleans, input_numbers, automations)
- **hyperion-card** — Floating "Now Printing" showcase card for Hyperion Kitchen Board

## Quick Start

```bash
npm install
npm test
```

## License

MIT
