# Listener First Version Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-ready, responsive Listener personal website with four immersive pages, accessible motion, environmental audio, and Supabase-backed messages and moments.

**Architecture:** A Next.js App Router application renders semantic page content above a single client-side ambient canvas. Focused UI components own navigation, motion, audio, and message-form behavior; a small data module isolates Supabase from route handlers and supplies explicit demo-mode fallbacks.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS, Framer Motion, Three.js, React Three Fiber, GSAP, Supabase, Zod, Vitest, Testing Library

## Global Constraints

- Chinese is the primary narrative language; English appears only as restrained atmospheric labels.
- The visual system uses a near-black background, silver-white text, pale cyan light, minimal typography, restrained glassmorphism, and cinematic spatial motion.
- Three.js is decorative only; navigation, content, forms, and audio controls remain semantic DOM.
- Audio never autoplays and only one environmental track may play at a time.
- `prefers-reduced-motion`, touch input, missing WebGL, missing audio, and narrow screens must retain complete content and controls.
- Supabase configuration enables persistent data; missing configuration explicitly uses non-persistent demo data.
- First version excludes authentication, admin moderation UI, uploads, CMS, analytics, payments, replies, i18n framework, and theme switching.

---

## File Map

- `app/layout.tsx`: root metadata, fonts, providers, navigation, page transitions, ambient layer.
- `app/page.tsx`, `app/about/page.tsx`, `app/sound/page.tsx`, `app/moment/page.tsx`: four route compositions.
- `app/api/messages/route.ts`, `app/api/moments/route.ts`: validated HTTP interfaces.
- `app/globals.css`: visual tokens, base styles, glass utilities, focus and reduced-motion rules.
- `components/ambient/*`: pointer state, particle canvas, ripple layer, animated sound mark.
- `components/layout/*`: glass navigation, page transition shell, footer.
- `components/home/*`, `components/about/*`, `components/sound/*`, `components/moment/*`: route-specific focused UI.
- `lib/content.ts`: immutable Chinese copy and demo content.
- `lib/audio.ts`: single-active-track state contract.
- `lib/validation.ts`: Zod request schemas and exported input types.
- `lib/data.ts`: Supabase-backed repository with demo fallback.
- `lib/supabase/server.ts`: server client construction from environment.
- `supabase/migrations/202608040001_listener_schema.sql`: schema, indexes, RLS, and policies.
- `tests/*`: unit and component tests for validation, fallback data, audio, and message form.
- `.env.example`, `README.md`: setup, Supabase, scripts, and deployment instructions.

### Task 1: Application Foundation and Visual Shell

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `vitest.setup.ts`
- Create: `app/layout.tsx`, `app/globals.css`, `app/page.tsx`
- Create: `components/layout/glass-nav.tsx`, `components/layout/page-shell.tsx`, `components/layout/site-footer.tsx`
- Create: `components/ambient/sound-mark.tsx`, `lib/content.ts`
- Test: `tests/sound-mark.test.tsx`

**Interfaces:**
- Produces: `SoundMark({ active?: boolean, compact?: boolean })`, `PageShell({ eyebrow, title, children })`, and global navigation shared by later pages.

- [ ] **Step 1: Scaffold the framework and install the exact runtime/test dependencies**

Create package scripts `dev`, `build`, `start`, `lint`, `typecheck`, and `test`. Install Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Three.js, `@react-three/fiber`, GSAP, Supabase JS, Zod, Vitest, jsdom, and Testing Library.

- [ ] **Step 2: Write the failing sound-mark test**

```tsx
render(<SoundMark active />);
expect(screen.getByLabelText("Listener 动态声波")).toBeInTheDocument();
expect(screen.getByLabelText("Listener 动态声波").querySelectorAll("span")).toHaveLength(7);
```

Run: `npm test -- tests/sound-mark.test.tsx`
Expected: FAIL because `SoundMark` does not exist.

- [ ] **Step 3: Implement the visual shell and sound mark**

Build seven animated bars with CSS custom properties, a fixed translucent navigation with four routes, semantic skip link, page shell, footer, metadata, and a minimal home hero. Add global color, typography, focus, glass, scrollbar, selection, and reduced-motion styles.

- [ ] **Step 4: Verify the foundation**

Run: `npm test -- tests/sound-mark.test.tsx && npm run typecheck && npm run build`
Expected: all commands exit 0 and Next.js reports `/` as generated.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs vitest.config.ts vitest.setup.ts app components/layout components/ambient/sound-mark.tsx lib/content.ts tests/sound-mark.test.tsx
git commit -m "feat: establish Listener visual foundation"
```

### Task 2: Ambient Interaction and Cinematic Motion

**Files:**
- Create: `components/ambient/ambient-provider.tsx`, `components/ambient/particle-field.tsx`, `components/ambient/ripple-layer.tsx`
- Create: `components/layout/route-transition.tsx`, `components/motion/reveal.tsx`, `components/motion/scroll-scene.tsx`
- Modify: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`
- Test: `tests/ripple-layer.test.tsx`, `tests/reveal.test.tsx`

**Interfaces:**
- Produces: `AmbientProvider`, `useAmbientPointer()`, `RippleLayer`, `ParticleField`, `Reveal`, and `ScrollScene`.
- Consumes: Task 1 root layout and visual tokens.

- [ ] **Step 1: Write failing interaction tests**

```tsx
render(<AmbientProvider><RippleLayer /></AmbientProvider>);
fireEvent.pointerDown(window, { clientX: 120, clientY: 90 });
expect(await screen.findByTestId("pointer-ripple")).toHaveStyle({ left: "120px", top: "90px" });
```

```tsx
window.matchMedia = vi.fn().mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() });
render(<Reveal><p>静下来</p></Reveal>);
expect(screen.getByText("静下来")).toBeVisible();
```

Run: `npm test -- tests/ripple-layer.test.tsx tests/reveal.test.tsx`
Expected: FAIL because ambient and reveal components do not exist.

- [ ] **Step 2: Implement pointer state and ripples**

Store normalized pointer coordinates in refs to avoid React renders on every move. Add capped, self-removing ripple items on pointer down. Mark the visual layer `aria-hidden` and `pointer-events: none`.

- [ ] **Step 3: Implement the particle field and fallbacks**

Render a single React Three Fiber canvas with an adaptive point count of 650 desktop / 220 mobile. Move nearby points gently from pointer coordinates, pause when the document is hidden, and render a CSS radial-gradient fallback before canvas readiness or when reduced motion is enabled.

- [ ] **Step 4: Implement route, reveal, and scroll motion**

Use Framer Motion for route opacity/blur/depth transitions and reusable reveals. Use GSAP ScrollTrigger only inside `ScrollScene`, dynamically import it on the client, scope it to the component, and revert the context on unmount.

- [ ] **Step 5: Verify ambient behavior**

Run: `npm test -- tests/ripple-layer.test.tsx tests/reveal.test.tsx && npm run typecheck && npm run build`
Expected: all commands exit 0; the canvas does not access `window` during server rendering.

- [ ] **Step 6: Commit**

```bash
git add app components/ambient components/layout/route-transition.tsx components/motion tests/ripple-layer.test.tsx tests/reveal.test.tsx
git commit -m "feat: add ambient spatial interactions"
```

### Task 3: About and Environmental Sound Experiences

**Files:**
- Create: `app/about/page.tsx`, `components/about/listener-profile.tsx`
- Create: `app/sound/page.tsx`, `components/sound/sound-gallery.tsx`, `components/sound/sound-card.tsx`
- Create: `lib/audio.ts`, `public/audio/README.md`
- Modify: `lib/content.ts`, `app/globals.css`
- Test: `tests/audio-state.test.ts`, `tests/sound-gallery.test.tsx`

**Interfaces:**
- Produces: `createAudioController()` with `play(id)`, `pause()`, `subscribe(listener)`, `getSnapshot()`; `SoundGallery({ tracks })`.
- Consumes: Task 1 shells and Task 2 reveal/scroll primitives.

- [ ] **Step 1: Write failing single-active-track tests**

```ts
const controller = createAudioController();
controller.play("rain");
expect(controller.getSnapshot()).toEqual({ activeId: "rain", status: "playing" });
controller.play("ocean");
expect(controller.getSnapshot()).toEqual({ activeId: "ocean", status: "playing" });
controller.pause();
expect(controller.getSnapshot()).toEqual({ activeId: null, status: "idle" });
```

Run: `npm test -- tests/audio-state.test.ts`
Expected: FAIL because the controller does not exist.

- [ ] **Step 2: Implement the audio state and gallery**

Keep one `HTMLAudioElement` in the gallery, load only after explicit play, stop the previous source before switching, expose loading/playing/error labels, and clean up on unmount. Use repository-hosted placeholders documented in `public/audio/README.md` when binary assets are not available; cards remain usable and expose failure state.

- [ ] **Step 3: Implement About and Sound pages**

Compose the listener statement, principles, sensory words, and restrained timeline on About. Compose four sound cards for rain, forest, coast, and night walk on Sound, with animated glow linked to active state and keyboard-operable buttons.

- [ ] **Step 4: Verify content and playback contract**

Run: `npm test -- tests/audio-state.test.ts tests/sound-gallery.test.tsx && npm run typecheck && npm run build`
Expected: one active track at a time, labels change correctly, and `/about` plus `/sound` are generated.

- [ ] **Step 5: Commit**

```bash
git add app/about app/sound components/about components/sound lib/audio.ts lib/content.ts public/audio tests/audio-state.test.ts tests/sound-gallery.test.tsx
git commit -m "feat: add listener profile and sound gallery"
```

### Task 4: Supabase Data Layer, APIs, and Moment Page

**Files:**
- Create: `lib/validation.ts`, `lib/data.ts`, `lib/supabase/server.ts`
- Create: `app/api/messages/route.ts`, `app/api/moments/route.ts`
- Create: `app/moment/page.tsx`, `components/moment/moment-cloud.tsx`, `components/moment/message-form.tsx`
- Create: `supabase/migrations/202608040001_listener_schema.sql`, `.env.example`
- Modify: `lib/content.ts`
- Test: `tests/validation.test.ts`, `tests/data-demo.test.ts`, `tests/message-form.test.tsx`

**Interfaces:**
- Produces: `messageInputSchema`, `momentInputSchema`, `listMessages()`, `createMessage(input)`, `listMoments()`, `createMoment(input)`, and JSON route responses `{ data, demo }` or `{ error: { code, message, fields? } }`.
- Consumes: Task 1 page shell, Task 2 reveal primitive, and global visual tokens.

- [ ] **Step 1: Write failing schema tests**

```ts
expect(messageInputSchema.safeParse({ name: "", content: "此刻听见雨" }).success).toBe(true);
expect(messageInputSchema.safeParse({ content: "" }).success).toBe(false);
expect(messageInputSchema.safeParse({ name: "听众".repeat(21), content: "有效内容" }).success).toBe(false);
expect(messageInputSchema.safeParse({ content: "声".repeat(501) }).success).toBe(false);
```

Run: `npm test -- tests/validation.test.ts`
Expected: FAIL because schemas do not exist.

- [ ] **Step 2: Implement schemas and demo repository tests**

Test that missing `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` cause list functions to return deterministic demo records with `demo: true`, and create message to return the sanitized submission with a generated id plus `demo: true`.

- [ ] **Step 3: Implement the isolated data layer**

Create the Supabase server client only when both environment variables exist. Select only public/approved rows, cap messages at 24 and moments at 18, sort descending, and map database rows into stable UI types. Use explicit demo results rather than catching configuration errors silently.

- [ ] **Step 4: Implement API routes**

Parse JSON safely, validate with Zod, return 400 with field errors for invalid input, return 503 for persistence-required moment creation without server configuration, and return 500 with a non-sensitive message for unexpected repository failures.

- [ ] **Step 5: Implement the Moment page and form**

Server-render initial moments and messages. Submit anonymous messages with fetch, preserve input on failure, disable only while submitting, announce success/error through `aria-live`, insert successful results at the top, and show a visible preview-mode badge when `demo: true`.

- [ ] **Step 6: Add SQL migration**

Create UUID tables with specified limits enforced by check constraints, timestamps, descending indexes, RLS enabled, public select policies limited to approved/public rows, and insert policy for visitor messages. Do not expose public moment insertion.

- [ ] **Step 7: Verify data and UI behavior**

Run: `npm test -- tests/validation.test.ts tests/data-demo.test.ts tests/message-form.test.tsx && npm run typecheck && npm run build`
Expected: schema boundaries, demo mode, form state, API compilation, and `/moment` generation all pass.

- [ ] **Step 8: Commit**

```bash
git add .env.example app/api app/moment components/moment lib/data.ts lib/validation.ts lib/supabase supabase tests/validation.test.ts tests/data-demo.test.ts tests/message-form.test.tsx
git commit -m "feat: add moments and Supabase message APIs"
```

### Task 5: Production Polish, Documentation, and Visual Verification

**Files:**
- Modify: `app/page.tsx`, `app/about/page.tsx`, `app/sound/page.tsx`, `app/moment/page.tsx`, `app/globals.css`
- Create: `README.md`
- Modify: `docs/superpowers/plans/2026-08-04-listener-first-version.md`

**Interfaces:**
- Consumes: all prior tasks; introduces no new public code interface.

- [ ] **Step 1: Complete homepage preview sections and metadata**

Add three editorial preview sections linking to About, Sound, and Moment. Add per-page Chinese titles/descriptions, Open Graph defaults, icons, and theme color. Ensure every page has one `h1` and meaningful link text.

- [ ] **Step 2: Verify responsive and accessible behavior in browser**

Run the production server and inspect 390×844, 768×1024, and 1440×900 viewports. Confirm navigation, focus order, touch controls, text wrapping, no horizontal overflow, pointer ripple, particle response, scroll reveals, route transitions, sound error/loading states, message submission, preview badge, and reduced motion.

- [ ] **Step 3: Fix only issues found in verification**

Limit edits to concrete layout, accessibility, motion, or runtime defects observed in Step 2. Recheck each affected viewport and interaction after the fix.

- [ ] **Step 4: Document local development and deployment**

Document Node requirements, install/dev/build commands, Supabase migration application, both required server environment variables, demo-mode behavior, adding audio files, and Vercel deployment. State that audio files are not bundled if only placeholders are present.

- [ ] **Step 5: Run the full release gate**

Run: `npm run lint && npm run typecheck && npm test && npm run build`
Expected: every command exits 0 with no TypeScript or build errors.

- [ ] **Step 6: Confirm repository state and commit**

Run: `git status --short && git diff --check`
Expected: only intended first-version files before commit; `git diff --check` has no output.

```bash
git add README.md app components lib public supabase tests .env.example package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs vitest.config.ts vitest.setup.ts docs/superpowers/plans/2026-08-04-listener-first-version.md
git commit -m "feat: deliver Listener immersive first version"
```
