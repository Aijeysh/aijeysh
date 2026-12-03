# NOËL — standalone Christmas route (styling repair)

## Install — replace the entire old folder

1. Stop your Next.js dev server (Ctrl+C).
2. Move your current `app/christmas` (or `src/app/christmas`) out of the app directory as a backup.
3. Extract the `christmas` folder from this ZIP into the same place. Do not merge the old and new versions. The replacement has `styles.ts`, not `christmas.module.css`. Ensure you have only one active `/christmas` route (including route groups).
4. From your project's root in Windows PowerShell, clear the default Next.js cache and restart:

   ```powershell
   Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
   npm run dev
   ```

   macOS/Linux: `rm -rf .next && npm run dev`. If your Next config defines a different build directory, clear that directory instead.
5. Go to http://localhost:3000/christmas and hard refresh (Ctrl+Shift+R). The heading should say **NOËL.**, not Christmas Studio.

## Why this version is different

The earlier screenshots show unstyled markup (giant SVG, inline snowflakes, default controls). This replacement renders a standard React `<style data-noel-styles="v3">` element directly with the route markup. All styles and classes have a unique namespace, and there are no CSS module imports, no Tailwind utilities, no external image/font assets and no added packages. The route uses an isolated, fixed viewport wrapper with its own vertical scrolling, intentionally covering the normal app shell. Global styles using `!important`, restrictive ancestors (e.g. transforms/containment), or a strict Content Security Policy may still interfere.

Check the DevTools console on `/christmas`:

```js
const route = document.querySelector('#noel-christmas-route');
const style = route?.querySelector('style[data-noel-styles="v3"]');
console.log({ route: !!route, style: !!style, rules: style?.sheet?.cssRules?.length, layout: route && getComputedStyle(route.querySelector('.noel-hero')).display });
```

Expected: route and style true, 148 rules (browser-dependent), layout `grid`. If route is false, you're running the old/different route. If the style exists but is blocked, look for CSP errors in Console. A strict CSP requires integrating your project's approved nonce/hash or external stylesheet approach; do not disable your site's security policy.

## Features

Scene-first winter village and interactive decorated evergreen, customizable lights, snow, colors, brightness, tree size and silhouette, garlands, gifts, personal message, sky presets, quiet mode, and a native customization dialog. The design is saved in localStorage with key `christmas-wonderland:v1`, retaining preferences from the preceding NOËL version. Old Christmas Studio preferences are not used. If storage is unavailable, temporary memory is used. Sharing sends only greeting text and URL, not saved decorations. Reset restores this version's defaults.

## Requirements and checks

Next.js App Router, React 18+ and TypeScript. No additional dependencies. Checked TS/TSX transpilation, style class references, and static rendered markup in Chromium at 320, 390, 768, 1024, 1440 and 1920px widths against a conflicting global stylesheet. No horizontal overflow in these tests. Static tests do not exercise live React events or actual Next.js bundling; run `npm run build` in your project. Next.js/React packages aren't installed in the validation environment, so a real Next.js build was not performed. The fixed wrapper normally covers the app shell but may need adjustment for transformed ancestors or persistent global overlays.
