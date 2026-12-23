# Sign Quest — Product Website

A responsive marketing website for Sign Quest, an ASL learning product focused on active signing practice and camera-based feedback. The site introduces the learning experience, guided lessons, quizzes, learner use cases and institutional pilots.

<p align="center"><img src="public/assets/showcase/lesson-interface.png" alt="Sign Quest lesson interface shown in the website showcase" width="720"></p>

## Run locally

Requires Node 18+ as specified in the package manifest (a supported modern LTS version is recommended).

```bash
npm ci
npm run dev
```

Vite prints the local URL, normally http://localhost:5173.

```bash
npm run build
npm run preview
```

## Implementation

| File | Purpose |
|---|---|
| [index.html](index.html) | Page content, navigation, product showcase and contact links |
| [styles.css](styles.css) | Responsive layout, typography and brand styling |
| [script.js](script.js) | Client-side interactions |
| [public/assets/](public/assets/) | Brand marks and product imagery |

The website uses HTML, CSS and JavaScript with Vite for development/build tooling. It is separate from the live learning application and does not include the production recognition model, backend or student accounts.

[Early ASL computer-vision experiment](https://github.com/jshivak-public/Sign-Quest-Demo-1) · [Engineering portfolio](https://james-shivak-portfolio.vercel.app)
