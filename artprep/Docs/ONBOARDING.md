# Art Prep — Codebase Onboarding

## Scope and method

- **Root:** `/home/askyla/projects/artprep`
- **Actual Expo app:** `/home/askyla/projects/artprep/artprep`
- **What I read:** all text source/config files, `package.json`, `app.json`, `tsconfig.json`, `eslint.config.js`, `AGENTS.md`, both READMEs, and the structure of `artprepcode.md`.
- **What I ran:** `tsc --noEmit`, `eslint .`, `expo export --platform web`, and an Expo web dev server smoke test on `/`, `/login`, and `/register` (all HTTP 200).
- **What I did not run:** a device/simulator build, backend integration (none exists), or a commit/push. I did not inspect `.env` files; there are none in the app directory.
- **Files removed:** none. All scaffolding and pre-existing files are preserved, including the UI/script components that are not wired into a screen yet.

**Current state in one line:** Art Prep is an Expo/React Native prototype with a landing page and validation-only login/register screens. A shared auth shell, shared auth styles, and a completed `Input` component are in place as scaffolding for the next steps; there is still no backend, database, file upload, script storage, or working authentication.

---

## Repository map

| Path | What it is | Stack | Source size | Git / notes |
|---|---|---|---|---|
| `/home/askyla/projects/artprep` | Repo root: README, LICENSE, `ONBOARDING.md`, `artprepcode.md` snapshot, `.git` | — | 3.9 MB excluding `node_modules`/`.expo` | Branch `audit_and_clean`; changes are currently uncommitted |
| `/home/askyla/projects/artprep/artprep` | The Expo app (`app.json`, `package.json`, `src/app`, components, assets) | Expo ~58, React Native 0.88, React 19.3, expo-router ~58, TypeScript strict | 16 `.ts`/`.tsx` source files | Tracked files include the app plus `artprepcode.md` at repo root; no `eas.json`, no `scripts/` |

The root `README.md` now describes the prototype, how to run it, the script list, the structure, known limitations, and the intended next work. `artprep/README.md` is a short pointer to the root README.

---

## Deep dive: Art Prep

### Purpose

The product vision is a production-management platform for film art departments: turn scripts into creative plans, production-ready sets, controlled budgets, and measurable results. The intended workflow is script upload → script library/selection → production planning.

The current code supports the first step visually: a landing page that describes the value, plus login/register screens that validate input and then tell the user authentication is not connected. There is no script list, upload handler, storage layer, or planning logic.

### Runtime and deployment

- **Framework:** Expo ~58.0.26 with React Native 0.88.1, React 19.3.0, expo-router ~58.0.32, TypeScript ~6.0.3 (strict).
- **Supporting libraries:** `react-native-reanimated` 4.7.1, `react-native-safe-area-context`, `react-native-screens`, `expo-image`, `expo-glass-effect`, `expo-symbols`, `expo-font`, `expo-constants`, `expo-device`, `expo-linking`, `expo-web-browser`, `expo-splash-screen`, `expo-status-bar`, `react-native-web`, gesture handler, worklets.
- **No backend/auth/storage/payment libraries** are installed. There is no `fetch`, `axios`, file-picker, file-system, SQLite, Supabase, Firebase, or secure-storage import anywhere in `src/`.
- **App config:** `app.json` sets name/slug `artprep`, portrait orientation, scheme `artprep`, Android adaptive icon, splash background, `expo-router` and `expo-splash-screen` plugins, `typedRoutes`, `reactCompiler`, and web output `server`. No `eas.json` or `app.config.js`.
- **Scripts:** `start`, `android`, `ios`, `web`, `lint` (`expo lint`), and `typecheck` (`tsc --noEmit`). The broken `reset-project` script was removed. There is no `build` script, but `expo export --platform web` works.
- **Local development:** install dependencies, then `npx expo start` (or `expo start --android`/`--ios`/`--web`). iOS/android native folders are generated via Continuous Native Generation; there are no checked-in `ios/` or `android/` directories.
- **Hosting/deployment:** none configured. Expo web is possible via `expo start --web`; EAS builds would require an `eas.json`/login and are not set up.

### App shell and navigation

- `src/app/_layout.tsx` renders an Expo Router `Stack` with `headerShown: false` and a black content style. File-based routes are the entire navigation model.
- Routes present:
  - `/` — `index.tsx`, landing page.
  - `/login` — `login.tsx`.
  - `/register` — `register.tsx`.
- **Shared auth shell:** `src/components/auth/AuthScreen.tsx` provides the safe-area/KeyboardAvoidingView/ScrollView wrapper, the "Art Prep" header with a "Back to Home" link, and the footer. Both login and register render inside it.
- **Shared auth styles:** `src/styles/auth.ts` holds the card, title, description, field, label, input, password container/input, show-password, primary button, and link styles. This removes most of the duplicated page/card/input styling that previously lived separately in login and register.
- **Landing (`index.tsx`):** header with "Art Prep" and a "Log In" link to `/login`; hero headline "Something For The Art Department" (now uses a real `\n` instead of literal `<br>` tags); two columns of service bullets; tagline "Plan. Shoot. Analyse"; footer. It switches layout at a 760 px width.
- **Login:** email/password fields, show/hide password, submit handler that validates non-empty fields and then shows an `Alert.alert("Authentication not connected", "We'll connect your account next.")`. A link goes to `/register`. There is no session, token storage, or navigation on success.
- **Register:** full name/email/password/confirm password, client-side validation for required fields, email shape, 8-character minimum, and password match; on success it shows an `Alert.alert("Registration ready", "...Account creation will be available once authentication is connected.")`. A link goes back to `/login`.
- No route is guarded. `/login` and `/register` are directly reachable, and there is no auth state to protect anything.

### Data model and storage

- **No database, no ORM, no file storage, no remote API.** The app has no persistence layer.
- `ScriptCard.tsx` defines a `Script` type (`id`, `name`, `uri`, `mimeType?`, `format`, `dateAdded`, `lastOpened?`) and a card component. It is preserved as scaffolding for a future script library.
- `UploadScriptCard.tsx` is a dashed "Upload Script" tile that says it accepts PDF/DOCX/TXT. It only calls an `onPress` prop; it is preserved as scaffolding for a future upload flow.
- `artprepcode.md` (337 KB, tracked) is a historical snapshot/dump, not runtime code. It includes a README, LICENSE, AGENTS.md, package files, and source sections. It references components that are absent or were empty placeholders (`ScriptFilters.tsx`, `ScriptLis.tsx`, `Badge.tsx`). Treat it as history/reference, not the source of truth. It is not deleted.

### API and integrations

- **None.** There are no API routes (this is Expo, not Next.js), no network calls, and no third-party services.
- Auth is intentionally stubbed; email/phone verification, password reset, OAuth, sessions, and token storage are all absent.
- Uploads, document parsing, budgeting calculations, and plan generation are described in the product/README language but not implemented.

### Auth and access control

- No authentication is enforced. Login/Register are local UI forms with `Alert` outcomes only.
- There is no secure storage, JWT/session, cookie, role check, or protected-route logic. Any screen can be opened directly through Expo Router.
- Do not describe these forms as authentication; they are validation mocks.

### UI and design notes

- Dark palette: background `#0b0b0b`, surface `#151515`, surface light `#202020`, border `#333333`, primary blue `#168BCB`, white text, muted greys. `src/constants/theme.ts` exports colors/spacing/radius/typography and is now used by the auth screens, landing background/logo, and footer.
- `index.tsx`: full-height dark `ScrollView` inside a `SafeAreaView`, header at 88% width/max 1010, hero, two-column list that collapses/stacks via the `isDesktop` flag, tagline, and a 45 px footer outside the scroll view. No images/illustrations are used.
- Login/register: share `AuthScreen` and `authStyles`; both use a white rounded card on the dark background, show/hide password controls, and footer buttons. There are no loading, disabled, or server-error states yet.
- **Preserved scaffolding (not dead code):**
  - `src/components/ui/Button.tsx`, `Card.tsx`, `EmptyState.tsx`, `Input.tsx`, `SearchInput.tsx`, `SectionHeader.tsx` — the design-system primitives. `Input.tsx` was an empty placeholder and is now a complete themed label/text-input component. The others are unused by the current screens but are intentional UI-kit scaffolding.
  - `src/components/scripts/ScriptCard.tsx` and `UploadScriptCard.tsx` — script list/upload tiles for the upcoming script feature.
  - `src/constants/theme.ts` — design tokens now used in several places; still the source of truth for the app.
- Brand/footer now reads "© 2026 Art Prep".

### Key file map

```
artprep/package.json                 # Expo/React Native deps and scripts
artprep/app.json                     # Expo config, scheme, plugins, web output
artprep/tsconfig.json                # strict TS, @/* -> src/*
artprep/src/app/_layout.tsx          # Expo Router Stack, no header, black background
artprep/src/app/index.tsx            # landing screen (Home)
artprep/src/app/login.tsx            # login form; validation + "not connected" alert
artprep/src/app/register.tsx         # register form; validation + "not ready" alert
artprep/src/components/auth/AuthScreen.tsx  # shared auth layout/header/footer
artprep/src/styles/auth.ts           # shared auth form styles
artprep/src/components/layout/footer.tsx  # shared footer
artprep/src/components/ui/Input.tsx  # completed themed text input
artprep/src/components/ui/Button.tsx     # preserved UI primitive
artprep/src/components/ui/Card.tsx       # preserved UI primitive
artprep/src/components/ui/EmptyState.tsx # preserved UI primitive
artprep/src/components/ui/SearchInput.tsx# preserved UI primitive
artprep/src/components/ui/SectionHeader.tsx # preserved UI primitive
artprep/src/components/scripts/ScriptCard.tsx       # preserved script-list scaffolding
artprep/src/components/scripts/UploadScriptCard.tsx # preserved upload scaffolding
artprep/src/constants/theme.ts       # design tokens
artprepcode.md                       # historical 337 KB snapshot; not runtime
```

### Scaffolding / what we are building ahead

The preserved components are intentionally ahead of the current screens. The likely next increments are:

1. **Real authentication** — wire `AuthScreen`, `authStyles`, and `Input`/`Button` to an auth provider (Supabase, Firebase, or a own API), add session/token storage, and protect routes.
2. **Script library and upload** — wire `ScriptCard`, `UploadScriptCard`, `SearchInput`, and `EmptyState` to a file picker and storage/API; define where `Script` records live.
3. **Planning and budgeting** — add the data models and calculations for sets, budgets, and production plans described in the product vision.
4. **Hardening** — add tests, EAS configuration, and a real deployment target.

Each step needs an API/storage decision first; the current app has no backend or persistence layer.

### Gaps, inconsistencies, and risks

1. **Authentication is a mock.** Login/register show informational alerts; no credentials are accepted or stored.
2. **No script workflow.** The script components are scaffolding, but there is no picker, storage, list state, or backend. The `Script` type has no owning store.
3. **Stale historical snapshot.** `artprepcode.md` documents removed/empty placeholders and is not source of truth. It is preserved as history; do not edit it as current source.
4. **README split.** The root README is accurate; the app README is now a short pointer. Keep them aligned if the scope changes.
5. **License split.** The root `LICENSE` is Apache-2.0; `artprep/LICENSE` is the Expo MIT template license. This is a real inconsistency; choose one project license before distributing.
6. **No tests or EAS config.** There are no test files and no `eas.json`; `expo export` works, but there is no CI/test path.
7. **Device/simulator behavior unverified.** The web dev server and export pass, but native rendering (keyboard, safe areas, the hero line break) has not been run on device.
8. **Preserved scaffolding can become dead code later.** If the script/UI features are not built, these files should be revisited. For now they are intentional, not accidental.

### Suggested reading order

1. `artprep/package.json` and `artprep/app.json` — stack and scripts.
2. `artprep/src/app/_layout.tsx` → `index.tsx` — routing and the landing screen.
3. `artprep/src/components/auth/AuthScreen.tsx` and `artprep/src/styles/auth.ts` — the shared auth foundation.
4. `artprep/src/app/login.tsx` and `register.tsx` — see where auth stops and how the scaffold is used.
5. `artprep/src/constants/theme.ts` and `artprep/src/components/ui/Input.tsx` — design tokens and the completed primitive.
6. `ScriptCard.tsx` / `UploadScriptCard.tsx` — the next feature's UI scaffold.
7. `artprepcode.md` only for historical context.

### Verification results

- `npm run typecheck` / `npx tsc --noEmit` — pass.
- `npm run lint` / `npx eslint .` — pass.
- `npx expo export --platform web` — pass; writes `dist/`.
- `npx expo start --web --port 8081` — serves `/`, `/login`, and `/register` with HTTP 200.
- Not run: device/simulator build, backend integration, tests (none present), commit/push.
