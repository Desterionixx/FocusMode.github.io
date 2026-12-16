# Focus Mode

One switch: night when you are resting, sunrise while you focus.

## Run

Needs Node.js 18 or newer.

    npm install
    npm run dev

Open the address Vite prints (usually http://localhost:5173).
`npm run build` creates a production copy in `dist/`.

## Where to change things

- `src/style.css`: colors, timing, layout
- `src/components/SkyScene.vue`: moon, sun, hills, fireflies
- `src/components/FocusToggle.vue`: the switch
- `src/composables/useStopwatch.js`: timestamp-based timer

Reloading the page ends the session and returns to FOCUS OFF.
