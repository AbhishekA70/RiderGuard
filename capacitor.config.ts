import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.riderguard.app",
  appName: "RIDERGUARD",
  webDir: "out",
  backgroundColor: "#070A12",
  android: {
    allowMixedContent: false,
  },
};

export default config;
