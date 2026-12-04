import type { AlertItem, CameraClip, DemoEvent, Device, EmergencyContact, Geofence, Ride } from "@/types";

// Fixed demo route around Ranchi, Jharkhand (fictional demo path near Lalpur / Kanke Rd)
export const DEMO_ROUTE: [number, number][] = [
  [23.3642, 85.3345], [23.3658, 85.3362], [23.3675, 85.3381], [23.369, 85.34],
  [23.3704, 85.3421], [23.3718, 85.3438], [23.3731, 85.3456], [23.3742, 85.3478],
  [23.375, 85.35], [23.3756, 85.3524], [23.3762, 85.3548], [23.3768, 85.3572],
  [23.3775, 85.3596], [23.3782, 85.362], [23.379, 85.3642], [23.38, 85.366],
];
export const DEMO_HOME: [number, number] = [23.3642, 85.3345];

export const nowIso = () => new Date().toISOString();
export const uid = (p = "id") => `${p}-${Math.random().toString(36).slice(2, 9)}`;

export const seedDevices: Device[] = [
  { id: "RG-GPS-001", name: "GPS Tracker", kind: "gps", status: "online", battery: 87, firmware: "v2.4.1-demo", lastSeen: nowIso(), health: 96 },
  { id: "RG-FCAM-001", name: "Front Dashcam", kind: "front-cam", status: "online", firmware: "v1.9.0-demo", lastSeen: nowIso(), health: 93 },
  { id: "RG-RCAM-001", name: "Rear Dashcam", kind: "rear-cam", status: "online", firmware: "v1.9.0-demo", lastSeen: nowIso(), health: 91 },
  { id: "RG-CRASH-001", name: "Crash Sensor", kind: "crash", status: "online", battery: 76, firmware: "v3.1.2-demo", lastSeen: nowIso(), health: 98 },
  { id: "RG-4G-001", name: "Cellular Modem", kind: "modem", status: "online", firmware: "v5.0.3-demo", lastSeen: nowIso(), health: 89 },
];

export const seedEvents: DemoEvent[] = [
  { id: uid("ev"), type: "gps", label: "GPS synchronized", detail: "Simulated fix acquired", at: new Date(Date.now() - 1000 * 60 * 4).toISOString(), severity: "info" },
  { id: uid("ev"), type: "ignition", label: "Ignition OFF", detail: "Demo state", at: new Date(Date.now() - 1000 * 60 * 32).toISOString(), severity: "info" },
  { id: uid("ev"), type: "camera", label: "Camera recording started", detail: "Front 1080p demo loop", at: new Date(Date.now() - 1000 * 60 * 55).toISOString(), severity: "info" },
  { id: uid("ev"), type: "geofence", label: "Geofence entered", detail: "Home Zone — Demo Ranchi", at: new Date(Date.now() - 1000 * 60 * 90).toISOString(), severity: "info" },
];

export const seedAlerts: AlertItem[] = [
  { id: uid("al"), title: "Geofence entered: Home Zone", detail: "Simulated entry event (demo).", category: "geofence", severity: "info", at: new Date(Date.now() - 1000 * 60 * 90).toISOString(), read: false, demo: true },
  { id: uid("al"), title: "Camera recording started", detail: "Front dashcam demo loop active.", category: "camera", severity: "info", at: new Date(Date.now() - 1000 * 60 * 55).toISOString(), read: true, demo: true },
  { id: uid("al"), title: "Tracker battery healthy", detail: "Simulated 87% charge.", category: "battery", severity: "info", at: new Date(Date.now() - 1000 * 60 * 120).toISOString(), read: true, demo: true },
];

export const seedGeofences: Geofence[] = [
  { id: "gf-home", name: "Home Zone — Demo Ranchi", lat: 23.3642, lng: 85.3345, radiusM: 350, enabled: true, entryAlert: true, exitAlert: true },
  { id: "gf-office", name: "Office Zone — Demo Ranchi", lat: 23.3768, lng: 85.3572, radiusM: 500, enabled: true, entryAlert: true, exitAlert: true },
];

export const seedContacts: EmergencyContact[] = [
  { id: "ec-1", name: "Priya Sharma", relation: "Sister", phone: "+919931122445", priority: 1 },
  { id: uid("ec"), name: "Rahul Verma", relation: "Friend", phone: "+919876543210", priority: 2 },
];

export const seedClips: CameraClip[] = [
  { id: uid("clip"), filename: "FRONT_2026-10-12_08-12_NormalRide.mp4", camera: "front", at: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(), durationSec: 180, event: "Normal Ride", sizeMb: 214 },
  { id: uid("clip"), filename: "REAR_2026-10-11_18-40_HardBraking.mp4", camera: "rear", at: new Date(Date.now() - 1000 * 60 * 60 * 40).toISOString(), durationSec: 60, event: "Hard Braking", sizeMb: 72 },
  { id: uid("clip"), filename: "FRONT_2026-10-10_22-05_Movement.mp4", camera: "front", at: new Date(Date.now() - 1000 * 60 * 60 * 60).toISOString(), durationSec: 45, event: "Movement Detected", sizeMb: 54 },
  { id: uid("clip"), filename: "REAR_2026-10-09_07-50_Parking.mp4", camera: "rear", at: new Date(Date.now() - 1000 * 60 * 60 * 90).toISOString(), durationSec: 120, event: "Parking Surveillance", sizeMb: 138 },
  { id: uid("clip"), filename: "FRONT_2026-10-08_09-15_CrashTest.mp4", camera: "front", at: new Date(Date.now() - 1000 * 60 * 60 * 110).toISOString(), durationSec: 30, event: "Crash Alert Test", sizeMb: 38 },
];

function mkRide(i: number): Ride {
  const start = new Date(Date.now() - i * 86400000 - 3600000 * 3);
  const end = new Date(start.getTime() + (28 + i * 3) * 60000);
  const dist = 12 + (i * 37 % 22) + i * 0.7;
  return {
    id: `ride-${i}`,
    startTime: start.toISOString(), endTime: end.toISOString(),
    distanceKm: Math.round(dist * 10) / 10,
    durationMin: Math.round((end.getTime() - start.getTime()) / 60000),
    avgSpeed: 34 + (i * 7 % 18), maxSpeed: 68 + (i * 11 % 30),
    startLoc: i % 2 ? "Lalpur, Ranchi (demo)" : "Kanke Rd, Ranchi (demo)",
    endLoc: i % 2 ? "Harmu, Ranchi (demo)" : "Bariatu, Ranchi (demo)",
    route: DEMO_ROUTE.slice(0, 6 + (i % 8)),
  };
}
export const seedRides: Ride[] = Array.from({ length: 12 }, (_, i) => mkRide(i + 1));
