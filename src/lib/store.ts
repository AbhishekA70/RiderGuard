"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AlertItem, CameraClip, CrashEventItem, DemoEvent, Device, EmergencyContact, Geofence, GPSPosition, Motorcycle, Prefs, Ride, Severity } from "@/types";
import { DEMO_HOME, DEMO_ROUTE, nowIso, seedAlerts, seedClips, seedContacts, seedDevices, seedEvents, seedGeofences, seedRides, uid } from "@/lib/seed";

export interface DemoState {
  hydrated: boolean; user: { name: string; email: string } | null;
  motorcycle: Motorcycle; position: GPSPosition;
  tracking: boolean; routeIndex: number; trail: [number, number][];
  tripDistKm: number; tripStartAt: string | null;
  ignition: boolean; moving: boolean; armed: boolean;
  gpsOk: boolean; cellOk: boolean; frontCam: boolean; rearCam: boolean;
  recording: { front: boolean; rear: boolean };
  trackerBattery: number; lastSync: string;
  events: DemoEvent[]; alerts: AlertItem[]; geofences: Geofence[];
  rides: Ride[]; clips: CameraClip[]; contacts: EmergencyContact[];
  crashes: CrashEventItem[]; crashActive: CrashEventItem | null;
  storageCapGb: number; storageUsedGb: number;
  camSettings: { resolution: string; loop: string; gsensor: string; parking: boolean; audio: boolean };
  prefs: Prefs;
  login: (email: string) => void; logout: () => void; setHydrated: () => void;
  pushEvent: (type: string, label: string, detail: string | undefined, severity: Severity) => void;
  pushAlert: (title: string, detail: string, category: AlertItem["category"], severity: Severity) => void;
  markAlert: (id: string) => void; markAllAlerts: () => void; deleteAlert: (id: string) => void;
  toggleArm: () => void; setIgnition: (v: boolean) => void; setTracking: (v: boolean) => void;
  tickSimulation: () => void;
  setDevice: (id: string, status: "online" | "offline") => void;
  setRecording: (cam: "front" | "rear", v: boolean) => void;
  setContactList: (c: EmergencyContact[]) => void;
  setGeofences: (g: Geofence[]) => void; setClips: (c: CameraClip[]) => void;
  setCrashActive: (c: CrashEventItem | null) => void; addCrash: (c: CrashEventItem) => void;
  setStorage: (used: number, cap: number) => void;
  setCamSettings: (s: Partial<DemoState["camSettings"]>) => void;
  setPrefs: (p: Partial<Prefs>) => void; setMotorcycle: (m: Partial<Motorcycle>) => void;
  setBattery: (v: number) => void; resetAll: () => void;
}

const trail0: [number, number][] = [DEMO_ROUTE[0], DEMO_ROUTE[1]];
const basePos = (): GPSPosition => ({ lat: DEMO_HOME[0], lng: DEMO_HOME[1], speedKmh: 0, heading: 72, accuracyM: 8, updatedAt: nowIso() });
export const useDemo = create<DemoState>()(persist((set, get) => ({
  hydrated: false, user: null,
  motorcycle: { displayName: "My Apache", manufacturer: "TVS", model: "Apache RTR 310", regNo: "JH-01-DM-3100", deviceId: "RG-AP310-001", nickname: "Storm", purchaseDate: "2024-06-15" },
  position: basePos(), tracking: false, routeIndex: 1, trail: trail0, tripDistKm: 0, tripStartAt: null,
  ignition: false, moving: false, armed: true, gpsOk: true, cellOk: true,
  frontCam: true, rearCam: true, recording: { front: true, rear: false },
  trackerBattery: 87, lastSync: nowIso(),
  events: seedEvents, alerts: seedAlerts, geofences: seedGeofences, rides: seedRides,
  clips: seedClips, contacts: seedContacts, crashes: [], crashActive: null,
  storageCapGb: 128, storageUsedGb: 41.6,
  camSettings: { resolution: "1080p", loop: "3 min", gsensor: "Medium", parking: true, audio: false },
  prefs: { theme: "dark", accent: "#75E6FF", reducedMotion: false, notif: { security: true, crash: true, geofence: true, camera: true, battery: true } },
  login: (email) => set({ user: { name: email === "demo@riderguard.app" ? "Abhishek" : email.split("@")[0], email } }),
  logout: () => set({ user: null }),
  setHydrated: () => set({ hydrated: true }),
  pushEvent: (type, label, detail, severity) => set((s) => ({ events: [{ id: uid("ev"), type, label, detail, at: nowIso(), severity }, ...s.events].slice(0, 200), lastSync: nowIso() })),
  pushAlert: (title, detail, category, severity) => set((s) => ({ alerts: [{ id: uid("al"), title, detail, category, severity, at: nowIso(), read: false, demo: true }, ...s.alerts].slice(0, 200) })),
  markAlert: (id) => set((s) => ({ alerts: s.alerts.map((a) => (a.id === id ? { ...a, read: true } : a)) })),
  markAllAlerts: () => set((s) => ({ alerts: s.alerts.map((a) => ({ ...a, read: true })) })),
  deleteAlert: (id) => set((s) => ({ alerts: s.alerts.filter((a) => a.id !== id) })),
  toggleArm: () => { const a = !get().armed; set({ armed: a }); get().pushEvent("security", a ? "Security ARMED" : "Security DISARMED", "Demo toggle only", a ? "info" : "warning"); },
  setIgnition: (v) => { set({ ignition: v }); get().pushEvent("ignition", v ? "Ignition ON" : "Ignition OFF", "Simulated", "info"); },
  setTracking: (v) => {
    if (v) { set({ tracking: true, tripStartAt: nowIso(), moving: true }); get().pushEvent("gps", "Tracking started", "SIMULATION ACTIVE", "info"); }
    else { set({ tracking: false, moving: false, position: { ...get().position, speedKmh: 0, updatedAt: nowIso() } }); get().pushEvent("gps", "Tracking stopped", "Trip done (sim)", "info"); }
  },
  tickSimulation: () => {
    const s = get(); if (!s.tracking) return;
    const n = (s.routeIndex + 1) % DEMO_ROUTE.length;
    const p = DEMO_ROUTE[n]; const q = DEMO_ROUTE[s.routeIndex];
    const heading = Math.round(((Math.atan2(p[1] - q[1], p[0] - q[0]) * 180) / Math.PI * -1 + 450) % 360);
    const speed = 28 + Math.round(Math.random() * 22);
    const step = 0.09 + Math.random() * 0.08;
    const pt: [number, number] = [p[0], p[1]];
    const trail: [number, number][] = [...s.trail, pt].slice(-60);
    set({ routeIndex: n, position: { lat: p[0], lng: p[1], speedKmh: speed, heading, accuracyM: 5 + Math.round(Math.random() * 6), updatedAt: nowIso() }, trail, moving: true, tripDistKm: +(s.tripDistKm + step).toFixed(3), lastSync: nowIso() });
    s.geofences.filter((g) => g.enabled).forEach((g) => {
      const d = Math.hypot((p[0] - g.lat) * 111000, (p[1] - g.lng) * 111000 * 0.92);
      const isIn = d < g.radiusM;
      const flags = get() as unknown as Record<string, boolean>;
      const wasIn = flags["gf-" + g.id] ?? true;
      flags["gf-" + g.id] = isIn;
      if (wasIn !== isIn && isIn && g.entryAlert) { get().pushEvent("geofence", "Geofence entered", g.name + " (simulated)", "info"); get().pushAlert("Geofence entered: " + g.name, "Simulated crossing — demo only.", "geofence", "info"); }
      if (wasIn !== isIn && !isIn && g.exitAlert) { get().pushEvent("geofence", "Geofence exited", g.name + " (simulated)", "warning"); get().pushAlert("Geofence exited: " + g.name, "Simulated crossing — demo only.", "geofence", "warning"); }
    });
  },
  setDevice: (id, status) => set(() => {
    const patch: Partial<DemoState> = {};
    if (id === "RG-FCAM-001") patch.frontCam = status === "online";
    if (id === "RG-RCAM-001") patch.rearCam = status === "online";
    if (id === "RG-GPS-001") patch.gpsOk = status === "online";
    if (id === "RG-4G-001") patch.cellOk = status === "online";
    return patch;
  }),
  setRecording: (cam, v) => set((s) => ({ recording: { ...s.recording, [cam]: v } })),
  setContactList: (c) => set({ contacts: c }),
  setGeofences: (g) => set({ geofences: g }),
  setClips: (c) => set({ clips: c }),
  setCrashActive: (c) => set({ crashActive: c }),
  addCrash: (c) => set((s) => ({ crashes: [c, ...s.crashes], crashActive: c })),
  setStorage: (used, cap) => set({ storageUsedGb: used, storageCapGb: cap }),
  setCamSettings: (x) => set((s) => ({ camSettings: { ...s.camSettings, ...x } })),
  setPrefs: (p) => set((s) => ({ prefs: { ...s.prefs, ...p } })),
  setMotorcycle: (m) => set((s) => ({ motorcycle: { ...s.motorcycle, ...m } })),
  setBattery: (v) => set({ trackerBattery: v }),
  resetAll: () => set({ position: basePos(), tracking: false, routeIndex: 1, trail: trail0, tripDistKm: 0, tripStartAt: null, ignition: false, moving: false, armed: true, gpsOk: true, cellOk: true, frontCam: true, rearCam: true, recording: { front: true, rear: false }, trackerBattery: 87, lastSync: nowIso(), events: seedEvents, alerts: seedAlerts, geofences: seedGeofences, rides: seedRides, clips: seedClips, contacts: seedContacts, crashes: [], crashActive: null, storageCapGb: 128, storageUsedGb: 41.6 }),
}), { name: "riderguard-demo-v1" }));

export const deviceList = (s: DemoState): Device[] => [
  { id: "RG-GPS-001", name: "GPS Tracker", kind: "gps", status: s.gpsOk ? "online" : "offline", battery: s.trackerBattery, firmware: "v2.4.1-demo", lastSeen: s.lastSync, health: s.gpsOk ? 96 : 20 },
  { id: "RG-FCAM-001", name: "Front Dashcam", kind: "front-cam", status: s.frontCam ? "online" : "offline", firmware: "v1.9.0-demo", lastSeen: s.lastSync, health: s.frontCam ? 93 : 15 },
  { id: "RG-RCAM-001", name: "Rear Dashcam", kind: "rear-cam", status: s.rearCam ? "online" : "offline", firmware: "v1.9.0-demo", lastSeen: s.lastSync, health: s.rearCam ? 91 : 15 },
  { id: "RG-CRASH-001", name: "Crash Sensor", kind: "crash", status: "online", battery: 76, firmware: "v3.1.2-demo", lastSeen: s.lastSync, health: 98 },
  { id: "RG-4G-001", name: "Cellular Modem", kind: "modem", status: s.cellOk ? "online" : "offline", firmware: "v5.0.3-demo", lastSeen: s.lastSync, health: s.cellOk ? 89 : 10 },
];
