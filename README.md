# Manyam SickleCare AI

React + Vite frontend prototype for community screening and care coordination.

Run `npm install`, then `npm run dev`. Use `npm run build` for a static production bundle in `dist`.

The prototype includes synthetic records, in-memory registration, local demo drafts, symptom referral guidance, fixed simulated image-analysis outputs, report downloads, a simplified HbA/HbS inheritance calculator, a schematic village map, care timelines, camp planning and accessibility settings. Clinical services, authentication, prescriptions, emergency dispatch and real AI are not connected. Enter synthetic details only.

Illustrations use lightweight CSS and SVG. The Leaflet map uses a schematic offline overlay; the optional Three.js / React Three Fiber cell lab has a lightweight 2D alternative. IndexedDB stores synthetic demo drafts. A service worker caches visited application assets. No GIS tiles, camera hardware integration, encrypted database or production clinical workflow is provided.

English and Telugu are available through the language selector on the landing page, role logins and workspace, including mobile. The selection persists on this device. Shared translations live in `src/locales/te.js` and are applied through the locale context in `src/i18n.jsx`. Form option values, patient IDs and credentials remain stable when language changes. Telugu fonts are bundled locally. Reports and accessible labels use the selected language. Names, IDs, email addresses and clinical abbreviations remain unchanged. Telugu audio requires a Telugu speech voice on the device; an explicit message appears when unavailable.

## Role logins

Open `/#/login` to choose a role. Each role has a separate login page, tailored dashboard and navigation. The demo password for all accounts is `CareDemo!2026`. Each login page has a **Fill demo details** button.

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

## Landing page design and assets

The landing page follows the supplied bright healthcare reference: photographic hero, quick service links, five service cards, an illustrative programme statistics strip, mission and emergency panels, educational guide dialogs and a responsive footer. Both languages and the existing role workflows are connected.

`public/images/clinical-hero.webp` was created with the built-in image generation tool and encoded as WebP for lower bandwidth. It depicts fictional staff, not an actual Manyam programme team. Final generation prompt:

> Create one photorealistic healthcare website hero photograph, horizontal wide landscape composition. A South Indian female medical laboratory scientist in her early 30s wearing a white lab coat, clear protective glasses and blue nitrile gloves, standing on the RIGHT half of frame, focused on using a pipette with a rack of small blood specimen test tubes at a modern pristine laboratory bench. A second scientist softly out of focus in the far background. Cool bright daylight, clean white and pale blue laboratory with large glass windows, refined natural editorial photography, realistic hands and equipment, premium trustworthy healthcare feeling. The LEFT third is an uncluttered softly defocused pale ice-blue laboratory background, plenty of room for website text, no people on left. No typography, no brand logos, no watermarks, no graphic overlays. The subject is illustrative fictional stock style, not a real programme staff member.

Supporting illustrative photographs are served locally: `consultation.jpg` from https://images.unsplash.com/photo-1576091160399-112ba8d25d1d and `care.jpg` from https://images.unsplash.com/photo-1576671081837-49000212a370. No staff endorsements or programme participation are implied by these photos.
