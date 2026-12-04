const { execSync } = require("child_process");
const fs = require("fs");
const tmp = process.env.TEMP;
// Extract JDK via PowerShell Expand-Archive in a detached process-safe way
try {
  console.log("extracting jdk...");
  execSync(`powershell -NoProfile -Command "Expand-Archive -Path '${tmp}\\jdk17.zip' -DestinationPath 'C:\\jdk17-tmp' -Force"`, { stdio: "inherit", timeout: 600000 });
  console.log("JDK-OK", fs.readdirSync("C:\\jdk17-tmp").join(","));
} catch (e) { console.log("JDK-FAIL", e.message); }
