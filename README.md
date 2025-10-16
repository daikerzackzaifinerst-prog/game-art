# Game UI & Interaction Prototype

This repository contains a browser-based prototype that explores heads-up display (HUD) concepts, menu overlays, toast notifications, and accessibility-focused interaction patterns for an adventure game experience.

## Getting started

1. Open `src/index.html` in a modern desktop browser (Chrome, Firefox, Edge, or Safari).
2. Interact with the gameplay scene and menus using the keyboard and mouse to explore the UI flow.

No build tooling is required for this prototype.

## Features

- **Comprehensive HUD** with animated health and energy bars, active status effect pills, mini-map preview, and contextual action prompts.
- **Modular overlay menus** for Settings, Help/Tutorial, and Character Summary, complete with focus trapping, escape-to-close, and descriptive copy.
- **Event toasts & notifications** that surface pickups, quest updates, and milestone celebrations with audio and subtle vibration feedback (where supported).
- **Keyboard-first interaction flow** with shortcut hints surfaced in the HUD, default focus management, and responsive UI cues.
- **Fine-tuned styling & motion** featuring layered glassmorphism panels, contextual highlights, and synthesized sonic feedback for key state changes.

## Keyboard & mouse controls

| Action | Input |
| --- | --- |
| Open settings menu | `S` |
| Open help/tutorial | `H` or `?` |
| Open character summary | `C` |
| Cycle mini-map focus | `M` |
| Simulate loot pickup | `P` |
| Simulate level up | `L` |
| Simulate quest update | `Q` |
| Adjust health | `Arrow Up` / `Arrow Down` |
| Adjust energy | `Arrow Right` / `Arrow Left` |
| Close active menu | `Esc` |

Interactive buttons in the scene allow you to trigger the same events with the mouse.

## Project structure

```
src/
├── app.js               # Entry point wiring HUD, menus, toasts, and inputs
├── components/
│   ├── FeedbackManager.js
│   ├── HUD.js
│   ├── InputManager.js
│   ├── MenuManager.js
│   └── ToastManager.js
├── index.html           # Prototype markup and asset links
└── styles.css           # Visual theme, layout, and animation styles
```

## Accessibility considerations

- Skip link and semantic landmarks aid screen-reader navigation.
- Menus use programmatic focus trapping, `Escape` handling, and screen reader announcements.
- Status effects and action prompts expose descriptive labels for assistive technologies.
- Synthesized audio feedback and optional vibration reinforce key state changes.

Feel free to adapt, extend, or integrate these patterns into a full game client or engine of your choice.
