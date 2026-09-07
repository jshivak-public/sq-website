# Sign Quest website — updated brand / repo-native imagery

This version keeps the clean, restrained redesign direction but replaces the generated photography with original assets from the supplied Sign Quest repository and updates the site around the current frog / SignQuest branding.

## Run locally

```bash
npm install
npm run dev
```

Vite will print the local URL (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Brand assets

- `public/assets/signquest-icon.png` — frog mark; also used as favicon
- `public/assets/signquest-wordmark.png` — updated SignQuest wordmark
- `public/assets/signquest-lockup.png` — combined mark + wordmark

Core colors are sampled from the updated logo:

- Navy / blue: `#173F62`, `#236595`
- Sky blue: `#63C6EC`, `#DFF1FB`
- Orange: `#F14D1B`
- Yellow: `#FEC34A`
- Frog green: `#85A04C`

## Repo-native imagery

Everything under `public/assets/repo/` is copied directly from the supplied Sign Quest repo. No generated photography is used in this build.
