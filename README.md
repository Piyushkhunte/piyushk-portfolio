# Piyush Khunte | Portfolio

Open **Portfolio-Preview.html** in your browser to try the complete site offline. The preview includes the images, icons, font, interactions and one-page résumé. External links still need a connection.

## Run locally

Install Node.js 24 with npm. Extract the ZIP and open a terminal in the Piyush-Portfolio folder, next to package.json.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro, usually http://localhost:4321. If PowerShell blocks npm.ps1 on Windows, use Command Prompt or run npm.cmd instead of npm.

| Command | Result |
| --- | --- |
| `npm run dev` | Start Astro with live updates |
| `npm run build` | Produce static files in dist |
| `npm run preview` | Serve the last production build locally |
| `npm run offline` | Rebuild the site and refresh Portfolio-Preview.html |

## Deploy to Vercel

1. Commit the extracted project to your own GitHub repository. The included .gitignore excludes generated files and local dependencies.
2. In Vercel, create a project and import that repository. Select the folder containing package.json as the root.
3. Use Node.js 24.x. The included vercel.json sets Astro, `npm run build` and the dist output directory. Deploy.
4. Open your live site and download the PDF using **Resume**. Test the Portfolio link in the downloaded PDF before sending it to employers.

The build uses PORTFOLIO_URL when supplied, then VERCEL_PROJECT_PRODUCTION_URL when available. For a custom domain set PORTFOLIO_URL to your full public HTTPS address in Vercel and redeploy. When neither variable exists, the résumé points to the existing Render portfolio. The offline preview in this ZIP uses that fallback.

No API keys, database, analytics scripts or backend services are required. Public contact information includes your phone, email, Instagram and WhatsApp. The downloadable résumé contains your phone and email too.

## Edit the site

| File | What to change |
| --- | --- |
| src/content.ts | Contact details, URLs, project descriptions, skills, education, certifications and activities |
| src/pages/index.astro | Navigation, experience, metrics, contact layout and search metadata |
| src/components/Hero.astro | Name, role, location, star field and primary buttons |
| src/components/Projects.astro | Project cards and detail dialogs |
| src/components/Socials.astro | Social icons |
| src/scene.ts | Spiral geometry, particle motion, lighting and interaction |
| src/motion.ts | Particle wave, visibility and playback controls |
| src/styles/motion.css | Project layout, marquee and skill grid |
| src/icons.json | Mapping of technology names to local SVG files in public/icons |
| src/interactions.ts | Theme, navigation, dialogs, show-all controls and email copying |
| src/styles/space.css | Opening scene, navigation and mobile typography |
| src/styles/site.css | Colors, typography, animations and responsive layouts |
| public/images | Local WebP artwork and project images |
| public/social.png | Social sharing card |
| src/assets/resume.pdf | One-page export of the supplied Word résumé |
| src/pages/Piyush_Khunte_Resume.pdf.ts | PDF annotations and automatic portfolio URL |

The current PDF link positions match the supplied résumé. If you replace it with a PDF that already has its own links, remove the annotation code from the endpoint or replace the endpoint with your PDF at public/Piyush_Khunte_Resume.pdf. In the latter case update the portfolio URL inside your PDF yourself.

## Content notes

The internship, graduation details and Treel project figures come from the supplied résumé. Update the current role when the internship ends. The contact section uses a portrait-based illustrated avatar. The About section uses the original photo. Treel opens a case study with an email action because the public company domain showed a different site from the project build. The bakery checkout is described as test mode. Some LinkedIn certificate pages may require sign-in.

Built with Astro, TypeScript and CSS. Font and icon license notices are in public/licenses.

## Motion and accessibility

The opening scene draws a 3D spiral of stars on a canvas. Sweep across the stars to scatter them, or click or tap for a burst. They return to their original paths as you stop moving. Drag to turn the field, or focus it with Tab and use the arrow keys. Enter and Space trigger a burst. The round replay button restarts the opening sequence.

The opening stays dark in both themes. The theme button changes the sections below. The blue wave above Projects responds to pointer movement. The technology logos sit directly on the page. Monochrome marks change color in dark mode.

The play and pause control in the header affects the whole site. Motion starts paused when the device requests reduced motion, unless you have chosen a different setting in the site. The page suspends animation outside the viewport and while the tab is hidden.

The three original apps are visible below the two featured projects. See All Projects also reveals Earthquake Analysis. Select a category under Technical skills to filter the technology icons. Generic database, API and delivery symbols represent SQL, REST APIs and Shiprocket.
