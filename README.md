# RIDERGUARD — Smart Ride Protection (Frontend Demo)

> **DEMO ONLY.** All GPS tracking, camera footage, crash detection, SMS/call, and hardware states are fully simulated in the browser. No real emergency call, SMS, email, or hardware connection is ever triggered. Use this as a frontend prototype, UI/UX reference, or demo scaffold — not as a production safety system.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Demo Credentials](#demo-credentials)
- [Getting Started (Web)](#getting-started-web)
- [Android Build with Capacitor](#android-build-with-capacitor)
- [Demo Control Panel](#demo-control-panel)
- [State Management & Mock Services](#state-management--mock-services)
- [Backend Integration Guide](#backend-integration-guide)
- [Available Scripts](#available-scripts)
- [Helper Scripts (`tools/`)](#helper-scripts-tools)
- [Environment Notes](#environment-notes)
- [Demo Limitations](#demo-limitations)
- [License](#license)
- [Support](#support)

## Overview

**Riderguard** is a premium liquid-glass web application demonstrating a smart motorcycle security concept. It simulates a complete rider protection suite including GPS live tracking, dual dashcam (front + rear), crash-event simulation with SOS countdown, geofencing, alert center, ride history, analytics, motorcycle profile, device management, and settings — all wrapped in a responsive Next.js 14 App Router shell with Tailwind CSS and Framer Motion animations.

The app is exported as a static site and bundled by Capacitor into a native Android WebView application (`com.riderguard.app`).

---

## Key Features

| Module | Description |
|--------|-------------|
| **Authentication** | Demo login, register, and forgot-password flows with one-click demo login (`demo@riderguard.app`). |
| **Overview Dashboard** | Home hub with connection status badge, quick stats, and navigation to all modules. |
| **Live GPS Tracking** | Simulated route near Ranchi, Jharkhand on a Leaflet + OpenStreetMap map. Speed, heading, accuracy, distance, and session time update in real time (demo). |
| **Dual Dashcam** | Front and rear camera preview panels (animated placeholders labeled "DEMO FOOTAGE"), recording toggle, clip library, storage simulation (64/128/256 GB), camera settings (resolution, loop, G-sensor, parking mode, audio). |
| **Crash & Safety** | Simulated crash event with 15-second countdown, "I'm Safe" / "Simulate Escalation" buttons, impact meter, gyro/accelerometer readouts, emergency contact management (Indian phone validation), and recent crash history. |
| **Ride History** | List of past simulated rides with distance, duration, average/max speed, start/end locations. |
| **Geofencing** | Create circular geofence zones centered on the bike position with entry/exit alerts. Crossing events are simulated from the demo position. |
| **Alerts Center** | Categorized alerts (security, ignition, movement, geofence, crash, camera, device, battery, storage) with mark-as-read, delete, and unread count badges. |
| **Analytics** | Charts (Recharts) for ride statistics and usage metrics. |
| **Motorcycle Profile** | Bike details: manufacturer, model, registration number, device ID, nickname, purchase date. |
| **Device Management** | Simulated device list: GPS Tracker, Front Dashcam, Rear Dashcam, Crash Sensor, Cellular Modem — each with online/offline status, battery, firmware, and health percentage. |
| **Settings** | Theme (dark/light), accent color, reduced motion, notification toggles per category. |
| **Demo Control Panel** | One-click simulation controls: start/stop GPS, ignition on/off, movement simulation, device connect/disconnect, geofence entry, battery warning, crash trigger, and full data reset. |

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | [Next.js](https://nextjs.org/) (App Router, static export) | 14.2.5 |
| UI Library | [React](https://react.dev/) | 18.3.1 |
| Language | [TypeScript](https://www.typescriptlang.org/) (strict mode) | 5.4.5 |
| Styling | [Tailwind CSS](https://tailwindcss.com/) | 3.4.4 |
| Animations | [Framer Motion](https://www.framer.com/motion/) | 11.2.10 |
| Icons | [Lucide React](https://lucide.dev/) | 0.400.0 |
| Maps | [Leaflet](https://leafletjs.com/) + [React-Leaflet](https://react-leaflet.js.org/) + OpenStreetMap | 1.9.4 / 4.2.1 |
| Charts | [Recharts](https://recharts.org/) | 2.12.7 |
| Forms | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) validation | 7.52.0 / 3.23.8 |
| Notifications | [Sonner](https://sonner.emilkowal.ski/) toast | 1.5.0 |
| State | [Zustand](https://zustand-demo.pmnd.rs/) with `localStorage` persistence | 4.5.4 |
| Dates | [date-fns](https://date-fns.org/) | 3.6.0 |
| Mobile Wrapper | [Capacitor](https://capacitorjs.com/) (Android) | 7.6.9 |
| Build Export | `next.config.mjs` → `output: 'export'` to `out/` |

## Project Structure

```
riderguard/
├── android/                    # Capacitor Android native project
│   ├── app/
│   │   └── src/main/assets/public/  # Synced Next.js static export
│   ├── gradle/
│   ├── build.gradle
│   ├── settings.gradle
│   ├── gradlew / gradlew.bat
│   └── variables.gradle
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout, metadata, Toaster provider
│   │   ├── page.tsx            # Home → redirects to /dashboard
│   │   ├── providers.tsx       # Client-side providers
│   │   ├── globals.css         # Global styles, Inter font
│   │   ├── login/              # Demo login page
│   │   ├── register/           # Demo register page
│   │   ├── forgot-password/    # Demo forgot-password page
│   │   ├── dashboard/          # Overview dashboard
│   │   ├── tracking/           # Live GPS simulation on Leaflet map
│   │   ├── dashcam/            # Dual dashcam studio (live, clips, storage, settings)
│   │   ├── safety/             # Crash & safety SOS simulation
│   │   ├── rides/              # Ride history
│   │   ├── geofencing/         # Geofence zone management
│   │   ├── alerts/             # Alert center
│   │   ├── analytics/          # Recharts analytics
│   │   ├── motorcycle/         # Motorcycle profile
│   │   ├── devices/            # Device management
│   │   └── settings/           # App preferences
│   ├── components/             # Shared React components
│   │   ├── Shell.tsx           # Sidebar navigation, top header, mobile bottom nav
│   │   ├── Guard.tsx           # Auth guard wrapper
│   │   ├── CrashModal.tsx      # Global crash-event modal flow
│   │   ├── DemoPanel.tsx       # Demo control panel (simulation triggers)
│   │   ├── CameraPreview.tsx   # Animated camera placeholder
│   │   ├── DemoMap.tsx         # Leaflet map wrapper with trail + geofences
│   │   ├── inner.tsx
│   │   └── glass/              # Liquid-glass design system
│   │       ├── GlassCard.tsx
│   │       ├── GlassBadge.tsx  (badges.tsx)
│   │       ├── modal.tsx       (GlassModal, Confirm)
│   │       └── switch.tsx      (GlassSwitch)
│   ├── lib/                    # Core logic & mock adapters
│   │   ├── store.ts            # Zustand store (useDemo) — full demo state
│   │   ├── services.ts         # Mock GPS & Camera service adapters
│   │   ├── auth.ts             # Demo credentials + Indian phone validator
│   │   ├── crash.ts            # Crash countdown / escalation logic
│   │   ├── seed.ts             # Seed data (events, alerts, rides, geofences, etc.)
│   │   └── cn.ts               # Tailwind class merge utility
│   └── types.ts                # TypeScript interfaces (Motorcycle, Device, GPSPosition, etc.)
├── tools/                      # Build helper scripts (Windows PowerShell / CMD)
│   ├── rungradle.cmd
│   ├── runbuild.cmd
│   ├── runcap.cmd
│   ├── dl-gradle.ps1 / dl-jdk17.ps1 / dl-jdk21.ps1
│   ├── extract-gradle.cjs / extract-jdk.cjs / extract-tools.cjs
│   ├── find-gradle.ps1 / downgrade.ps1
│   └── ...
├── capacitor.config.ts         # Capacitor configuration (appId, appName, webDir)
├── next.config.mjs             # Next.js config (static export, webpack fallbacks)
├── tailwind.config.ts          # Tailwind theme (glass colors, shadows, border-radius)
├── tsconfig.json               # TypeScript config (strict, path aliases @/*)
├── package.json                # Dependencies & npm scripts
├── .eslintrc.json              # ESLint config
├── .gitignore                  # Git ignore rules
├── app-screenshot.png          # App screenshot
├── build-riderguard.ps1        # Build automation script
├── check-env.cjs               # Environment verification script
├── README.md                   # This file
└── BUILD-STATUS.md             # Android build environment status notes
```

## Android Build with Capacitor

Riderguard is exported as a static site (`output: 'export'`) and bundled by Capacitor into a native Android WebView application.

### Package Info

| Property | Value |
|----------|-------|
| App ID | `com.riderguard.app` |
| App Name | `RIDERGUARD` |
| minSdk | 23 |
| targetSdk / compileSdk | 37 |
| WebView output | `out/` → `android/app/src/main/assets/public/` |
| APK output | `android/app/build/outputs/apk/debug/app-debug.apk` |

### Prerequisites

- Node 18+
- Android SDK (platform 37, build-tools 36.0.0, platform-tools)
- **JDK 21** (set `JAVA_HOME`). Note: Android Studio's bundled JBR is Java 25 — too new for Gradle 8.11.1. Use Temurin JDK 21.
- Gradle 8.11.1 (provisioned by the Gradle wrapper)

```bash
npm run build              # static export to out/
npx cap sync android       # copies out/ → android/app/src/main/assets/public
tools\rungradle.cmd
```

### Helper Scripts (`tools/`)

| Script | Purpose |
|--------|---------|
| `tools\rungradle.cmd` | Runs `.\gradlew.bat assembleDebug` with `JAVA_HOME`/`ANDROID_HOME` set |
| `tools\runbuild.cmd` | Runs Next.js production build |
| `tools\runcap.cmd` | Runs `npx cap sync android` |
| `tools\dl-gradle.ps1` | Downloads Gradle 8.11.1 distribution |
| `tools\dl-jdk17.ps1` / `tools\dl-jdk21.ps1` | Downloads Temurin JDK 17 / 21 |
| `tools\extract-jdk.cjs` | Extracts downloaded JDK archive |
| `tools\extract-tools.cjs` | General extraction utilities |
| `tools\find-gradle.ps1` | Locates Gradle installation |
| `tools\downgrade.ps1` | Downgrade helper |
| `build-riderguard.ps1` | Full build automation script |

### Environment Notes

- **Android Studio JBR** is Java 25 — too new for Gradle 8.11.1. The build scripts use Temurin JDK 21 at `C:\Users\kevin\.jdks\temurin-21`.
- The local Android SDK ships platform `platforms;android-37.0` (minor-versioned). A patched integer-level copy exists at `platforms/android-37` for AGP 8.7.2 compatibility (see `android/gradle.properties`: `android.suppressUnsupportedCompileSdk=37`).
- The SDK block in `android/variables.gradle` was updated from `compileSdkVersion = 35` to `37` to match the installed SDK.
- Environment variables: `ANDROID_HOME`, `ANDROID_SDK_ROOT`, `JAVA_HOME` must be set for Gradle builds.

See `BUILD-STATUS.md` for detailed Android build environment status and next steps.

## Demo Credentials

| Field | Value |
|-------|-------|
| Email | `demo@riderguard.app` |
| Password | `Rider@123` |
| One-click | Press **Demo Login — one click** on the login page |

Demo data persists in `localStorage` under key `riderguard-demo-v1`. Reset anytime via **DEMO CONTROL → RESET ALL DEMO DATA** or Settings → Clear demo data.

---

## Getting Started (Web)

### Prerequisites

- Node.js 18+
- npm (comes with Node)

### Installation

```bash
# Navigate to the project
cd c:\Users\kevin\Desktop\Riderguard

# Install dependencies
npm install

# Start the development server (http://localhost:3000)
npm run dev
```

### Other Scripts

```bash
npm run typecheck   # TypeScript strict type check
npm run lint        # ESLint
npm run build       # Production build + static export to out/
npm run start       # Start production server (after build)
```

Open `http://localhost:3000` in your browser. The app will redirect to `/dashboard`.

---

## Demo Control Panel

The **Demo Control Panel** (floating panel, accessible from the header or bottom navigation) lets you simulate hardware and security events without any real devices:

- **Start / Stop GPS simulation** — Begin or end the simulated route tracking near Ranchi
- **Ignition ON / OFF** — Toggle simulated bike ignition state
- **Simulate movement** — Trigger movement detection alert
- **Device connect/disconnect** — Toggle individual devices (GPS, front cam, rear cam, cellular) online/offline
- **Reconnect devices** — Bring all simulated devices back online
- **Simulate geofence entry** — Trigger a geofence crossing event
- **Simulate battery warning** — Push a low-battery alert (14%)
- **Simulate crash event** — Launch the 15-second crash countdown modal
- **RESET ALL DEMO DATA** — Restore the initial simulated scenario (keeps login session)

---

## State Management & Mock Services

### Zustand Store (`src/lib/store.ts`)

The entire demo state lives in a single persisted Zustand store (`useDemo`), persisted to `localStorage` key `riderguard-demo-v1`. It manages:

- **User**: name, email (demo login)
- **Motorcycle**: display name, manufacturer, model, registration, device ID, nickname, purchase date
- **GPS Position**: lat, lng, speed, heading, accuracy, timestamp
- **Tracking state**: tracking active, route index, trail coordinates, trip distance, session start
- **Ignition / Moving / Armed** booleans
- **Device status**: GPS, cellular, front camera, rear camera online/offline
- **Camera recording**: front/rear recording flags
- **Tracker battery** and last sync time
- **Events, alerts, geofences, rides, clips, contacts, crashes** arrays
- **Storage**: used GB / capacity GB
- **Camera settings**: resolution, loop interval, G-sensor sensitivity, parking mode, audio
- **Preferences**: theme, accent color, reduced motion, per-category notifications

Key actions include: `login`, `logout`, `setTracking`, `setIgnition`, `toggleArm`, `pushEvent`, `pushAlert`, `setDevice`, `setRecording`, `setGeofences`, `setClips`, `setContactList`, `addCrash`, `setCrashActive`, `resetAll`, `tickSimulation`.

### Mock Service Adapters (`src/lib/services.ts`)

Two mock service adapters are provided as drop-in replacements for a real backend:

- `useGpsService()` — `getCurrentPosition`, `startTracking`, `stopTracking`
- `useCameraService()` — `getCameraStatus`, `startRecording`, `stopRecording`

These are thin wrappers around the Zustand store actions, so swapping in real `fetch`/`WebSocket` clients later requires no UI changes.

---

## Backend Integration Guide

To replace the mock demo layer with a real backend:

1. **Edit `src/lib/services.ts`** — Replace mock adapters with `fetch`/`WebSocket` clients:
   - `GET /gps` — current position
   - `WS /stream` — live GPS stream
   - `POST /crash/ack` — crash acknowledgment
   - `POST /contacts` — emergency contacts
   - `GET /geofences` — geofence zones
   - etc.

2. **Update `src/lib/store.ts`** — Hydrate state from API instead of `seed.ts`; add auth token storage and refresh logic.

3. **Update `src/lib/auth.ts`** — Replace `isDemoCreds` with real authentication (JWT, OAuth, etc.).

4. **Hardware layer (production only)**:
   - GPS tracker via MQTT
   - Dashcam upload pipeline
   - Crash IMU thresholds validated on-device
   - SMS gateway + emergency dispatch — **only after certification**

> ⚠️ **Warning:** The current demo never sends SMS, makes calls, or contacts emergency services. A production crash-detection system requires extensive testing, certification, and regulatory compliance before any real emergency integration.

---

## Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| dev | `npm run dev` | Start Next.js dev server at `http://localhost:3000` |
| build | `npm run build` | Production build + static export to `out/` |
| start | `npm run start` | Start Next.js production server |
| lint | `npm run lint` | Run ESLint |
| typecheck | `npm run typecheck` | Run TypeScript strict type check (`tsc --noEmit`) |

---

## Demo Limitations

- **Fixed fictional route** near Ranchi, Jharkhand — coordinates are not real measurements.
- **Camera panels** are animated placeholders labeled "DEMO FOOTAGE" — no real camera hardware.
- **Crash flow** is a UI simulation — the 15-second countdown, escalation, and "I'm Safe" buttons send nothing to any emergency service.
- **Contacts, geofences, clips, settings** persist in `localStorage` only (key `riderguard-demo-v1`).
- **Reset** via header **DEMO CONTROL → RESET ALL DEMO DATA** or Settings → Clear demo data.
- **No real SMS, calls, emails, or hardware connections** are ever triggered.

---

## License

This project is a frontend demonstration prototype. All rights reserved.

---

## Support

For questions about the Riderguard demo, check `BUILD-STATUS.md` for Android build environment notes, or review the source in `src/lib/` for the mock state and service layer.
