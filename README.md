# Manyam SickleCare AI

React + Vite frontend prototype for community screening and care coordination.

Run `npm install`, then `npm run dev`. Use `npm run build` for a static production bundle in `dist`.

The prototype includes synthetic records, in-memory registration, local demo drafts, symptom referral guidance, fixed simulated image-analysis outputs, report downloads, a simplified HbA/HbS inheritance calculator, a schematic village map, care timelines, camp planning and accessibility settings. Clinical services, authentication, prescriptions, emergency dispatch and real AI are not connected. Enter synthetic details only.

Illustrations use lightweight CSS and SVG. The Leaflet map uses a schematic offline overlay; the optional Three.js / React Three Fiber cell lab has a lightweight 2D alternative. IndexedDB stores synthetic demo drafts. A service worker caches visited application assets. No GIS tiles, camera hardware integration, encrypted database or production clinical workflow is provided.

English and Telugu are available through the language selector on the landing page, role logins and workspace, including mobile. The selection persists on this device. Shared translations live in `src/locales/te.js` and are applied through the locale context in `src/i18n.jsx`. Form option values, patient IDs and credentials remain stable when language changes. Telugu fonts are bundled locally. Reports and accessible labels use the selected language. Names, IDs, email addresses and clinical abbreviations remain unchanged. Telugu audio requires a Telugu speech voice on the device; an explicit message appears when unavailable.

## Role logins

Open `/#/login` to go directly to the ASHA worker split-screen login. Use the role switcher on the login form to open another role's login; there is no intermediate role-selection page. Each role has a separate login page, tailored dashboard and navigation. The demo password for all accounts is `CareDemo!2026`. Each login page has a **Fill demo details** button.

Each login uses equal desktop split panels: a dark role-specific preview on the left and a focused form on the right. ASHA workers see a village network, doctors a care-record preview, laboratory technicians a simulated cell view, patients an appointment card, and administrators programme charts. The role switcher opens the corresponding page and clears entered credentials. On mobile the panels stack vertically. Both English and Telugu layouts are supported; previews use synthetic data.

| Role | Login page | Demo identity | Available tools |
| --- | --- | --- | --- |
| ASHA worker | `/#/login/asha` | `asha@manyam.demo` | Registration, screening, monitoring, village map and camps |
| Doctor | `/#/login/doctor` | `doctor@manyam.demo` | Registration, screening, analysis, reports, monitoring and village map |
| Laboratory technician | `/#/login/lab` | `lab@manyam.demo` | Analysis studio and laboratory reports |
| Patient | `/#/login/patient` | `MS-2041` | Personal demo report and care overview |
| Administrator | `/#/login/admin` | `admin@manyam.demo` | All demonstration modules and programme overview |

All roles can access education, genetics, emergency information and their session settings. Education, genetics and emergency information are also accessible without signing in. Workspace URLs require a demo session, and unavailable pages show an access message. Sessions survive a reload in the same tab, expire after the selected duration and clear on sign-out. Patient views receive only the matching synthetic record.

These are browser-only demonstration checks. Credentials and synthetic data are included in the frontend bundle, and session storage can be edited by the user. This is not a security boundary for real patient data. Production use requires server authentication and authorization on every data request. No passwords are saved in browser storage.

Browser checks: `npx playwright test` (uses local Chrome, with Vite running on port 5173).

## Brand assets

The Manyam logo combines a teal blood-drop outline and a ruby crescent-shaped cell. `src/Brand.jsx` shares the emblem and accessible text wordmark across the landing page, workspace, health-card preview and all role logins. The browser favicon and installable-app icons use the same symbol.

Downloadable transparent files in `public/brand/`:

- `manyam-logo-primary.png` / `.svg`: navy wordmark for light backgrounds.
- `manyam-logo-white.png` / `.svg`: white wordmark for dark backgrounds.
- `manyam-emblem.png`: original generated symbol; `manyam-emblem.webp` is the lightweight website version.
- `manyam-icon-64.png`, `manyam-icon-192.png`, `manyam-icon-512.png`: favicon and app icons.

The SVG lockups embed the raster symbol with live text; they are not traced vector masters. The emblem was created with the built-in image generation tool. Exported sizes preserve transparency. Final generation prompt:

> Design one premium standalone healthcare brand emblem for Manyam SickleCare AI, a community sickle-cell screening and care platform serving tribal communities in India. Deliver ONLY the symbol, NO letters, NO words, NO typography. A highly refined flat vector-style emblem built from just two bold flowing shapes: a medical teal (#14B8A6) ribbon forms a clean upward-pointing blood droplet silhouette; a ruby red (#DC2626) crescent-shaped red blood cell is nested naturally within the lower interior of the droplet. Carefully balanced organic curves, generous clean negative space, calm trustworthy modern healthcare identity, distinctive compact silhouette, legible at favicon sizes. Think sophisticated medical research foundation logo, not a generic clipart blood drop. Two solid brand colors only, no gradients, no shadows, no 3D, no mockup, no badge container, no medical cross, no decorative circuitry. Square composition with emblem occupying about 85 percent of canvas and equal clean margins. True transparent background with alpha, suitable on navy and white websites.
