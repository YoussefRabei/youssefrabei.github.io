# Youssef Rabei · Portfolio V2

A fresh React and TypeScript implementation of the supplied V2 editorial design. It pairs a real Three.js torus knot with a 20 KB still rendered from the same scene. The desktop studio loads separately and stops continuous rendering when it is offscreen or paused. Small screens and reduced-motion users get the still immediately.

## Review locally

Use Node.js 24 and npm. Extract the source archive, enter the extracted project directory, and run:

```bash
npm ci
npm run build
npm run preview
```

Open `http://localhost:3000/`. For the production-build archive, extract it and run `python3 -m http.server 3000 --directory dist` from the extracted folder. Serve the build over HTTP so ES modules can load. Vite binds to `0.0.0.0` and checks port availability before starting. To use a private preview proxy, set `PORTFOLIO_PREVIEW_HOST` to its exact hostname before starting Vite. Example:

```bash
PORTFOLIO_PREVIEW_HOST=preview.example.com npm run preview -- --base /v2/
```

## Test and audit

```bash
npx playwright install --with-deps chromium
npm run build
npm test
```

The suite uses desktop, tablet and mobile Chromium configurations and a separate desktop WebGL check. It covers keyboard navigation, modal focus, filtering, downloaded PDF content type, theme persistence, the motion control, keyboard-visible states, skills, responsive width, console and asset errors, link destinations and axe checks in both themes. Screenshots are saved to `screenshots/`. To use an installed browser, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

With a production preview running, use `npm run audit -- http://127.0.0.1:3000/`. Set `CHROME_PATH` to use a specific Chromium binary. Lighthouse reports are written to `reports/`. Lab audits are sensitive to concurrent activity. Run them separately from the test suite.

## Update content

The source of truth is `src/portfolio.ts`. Professional information comes from the supplied CV, OrangeHRM scope is checked against its public repository, and the OpenMRS description is labeled as coming from the supplied V2 reference. Professional links include the public GitHub profile and repository and the LinkedIn URL supplied by Youssef.

The website serves the approved PDF at `public/Youssef_Rabei_CV.pdf` unchanged. The optional ReportLab script generates a separate draft from site data in the project root.

```bash
node --input-type=module -e "import { profile, experience, skills, projects } from './src/portfolio.ts'; console.log(JSON.stringify({profile,experience,skills,projects}))" | python scripts/generate-resume.py
```

## Publish after approval

Use the GitHub user-site repository `YoussefRabei/youssefrabei.github.io` for the intended root URL. Configure **Settings → Pages → Build and deployment → GitHub Actions**. On `main`, run **Portfolio verification and Pages** manually with **Publish** selected. The workflow builds and tests before deploying. Ordinary pushes and pull requests run checks without publishing.
