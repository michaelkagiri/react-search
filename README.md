# Snake

Vite + React + TypeScript + Tailwind CSS v4. No gradients, no emoji.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build into dist/
```

## Controls
- PC: arrow keys or WASD to steer, Space or Escape to pause, Enter or Space to start.
- Touch: swipe the board, or choose D-pad or Pad (drag trackpad) from the Controls dropdown.

## Project structure
```
src/
  main.tsx              entry point
  App.tsx               page layout, wires hooks to components
  index.css             Tailwind, theme tokens (light, dark, black), animations
  types/                shared TypeScript types
  config/constants.ts   grid size, difficulties, keys, storage keys, colours
  lib/                  storage, haptics, direction helper (no React)
  game/                 engine (rules), particles, renderer (canvas drawing); no React
  hooks/                useSnakeGame, useKeyboardControls, useSwipe, useCanvasRenderer,
                        useTheme, usePersistentState
  components/           Header, ScoreBoard, Toolbar, GameBoard, Overlay, Dropdown,
                        ThemeMenu, ControlsMenu, HapticsToggle, DPad, TrackPad,
                        TouchControls, Hint, Button
```

## Themes
Auto, Light, Dark and Black (true black for OLED), chosen from the Theme dropdown and saved.
Colours are CSS variables in `src/index.css`; add a theme by adding one block there and an entry
in `THEME_OPTIONS`.

## Haptics (src/lib/haptics.ts)
- Android browsers: Vibration API.
- iPhone Safari (iOS 17.4+): hidden switch trick; fires on touches only.
- Native app through Capacitor: real Taptic Engine for every event.

```bash
npm i -D @capacitor/ios @capacitor/android
npx cap add ios      # needs a Mac with Xcode
npm run cap:sync
npx cap open ios
```
