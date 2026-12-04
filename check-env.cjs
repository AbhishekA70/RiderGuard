const fs = require("fs");
const path = require("path");
const tmp = process.env.TEMP;
for (const f of ["cmdtools.zip", "jdk17.zip"]) {
  const p = path.join(tmp, f);
  try {
    const st = fs.statSync(p);
    console.log(f, "size=" + st.size);
  } catch { console.log(f, "MISSING"); }
}
for (const d of ["C:\\jdk17-tmp", "C:\\jdk17", "C:\\Android\\Sdk"]) {
  try {
    console.log(d, "=>", fs.readdirSync(d).slice(0, 8).join(","));
  } catch { console.log(d, "MISSING"); }
}
console.log("sdk-env:", process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || "(unset)");
