// Runner: spawn `npm run build` with Node/npm on PATH, capture everything.
const { spawnSync } = require("child_process");
const cwd = "C:\\Users\\kevin\\Desktop\\Riderguard";
const result = spawnSync("cmd", ["/d", "/c", "npm", "run", "build"], {
  cwd,
  stdio: ["ignore", "pipe", "pipe"],
  env: { ...process.env, PATH: "C:\\Program Files\\nodejs;" + process.env.PATH },
});
process.stdout.write(result.stdout || "");
process.stderr.write(result.stderr || "");
process.exit(result.status ?? 1);
