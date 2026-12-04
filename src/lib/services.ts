import { useDemo } from "@/lib/store";
// Mock service adapters — swap with real backend later without touching UI.
export function useGpsService() {
  const s = useDemo();
  return {
    getCurrentPosition: async () => s.position,
    startTracking: async () => s.setTracking(true),
    stopTracking: async () => s.setTracking(false),
  };
}
export function useCameraService() {
  const s = useDemo();
  return {
    getCameraStatus: async () => ({ front: s.frontCam, rear: s.rearCam, recording: s.recording }),
    startRecording: async (cam: "front" | "rear") => { s.setRecording(cam, true); s.pushEvent("camera", `Recording started (${cam})`, "Demo loop", "info"); },
    stopRecording: async (cam: "front" | "rear") => { s.setRecording(cam, false); s.pushEvent("camera", `Recording stopped (${cam})`, "Demo loop", "info"); },
  };
}
