export type Severity = "info" | "warning" | "critical";
export type AlertCategory = "security" | "ignition" | "movement" | "geofence" | "crash" | "camera" | "device" | "battery" | "storage";
export interface User { name: string; email: string; avatar?: string; }
export interface Motorcycle { displayName: string; manufacturer: string; model: string; regNo: string; deviceId: string; nickname: string; purchaseDate: string; }
export interface Device { id: string; name: string; kind: "gps" | "front-cam" | "rear-cam" | "crash" | "modem"; status: "online" | "offline"; battery?: number; firmware: string; lastSeen: string; health: number; }
export interface GPSPosition { lat: number; lng: number; speedKmh: number; heading: number; accuracyM: number; updatedAt: string; }
export interface DemoEvent { id: string; type: string; label: string; detail?: string; at: string; severity: Severity; }
export interface AlertItem { id: string; title: string; detail: string; category: AlertCategory; severity: Severity; at: string; read: boolean; demo: boolean; }
export interface Geofence { id: string; name: string; lat: number; lng: number; radiusM: number; enabled: boolean; entryAlert: boolean; exitAlert: boolean; }
export interface Ride { id: string; startTime: string; endTime: string; distanceKm: number; durationMin: number; avgSpeed: number; maxSpeed: number; startLoc: string; endLoc: string; route: [number, number][]; }
export interface CameraClip { id: string; filename: string; camera: "front" | "rear"; at: string; durationSec: number; event: string; sizeMb: number; }
export interface EmergencyContact { id: string; name: string; relation: string; phone: string; priority: number; }
export interface CrashEventItem { id: string; at: string; lat: number; lng: number; intensityG: number; status: "simulated" | "dismissed" | "escalated"; }
export interface Prefs { theme: "dark" | "light"; accent: string; reducedMotion: boolean; notif: Record<string, boolean>; }
