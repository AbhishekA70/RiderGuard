const { execSync } = require('child_process');
const tmp = process.env.TEMP;
function sh(cmd) { return execSync(cmd, { encoding: 'utf8', stdio: 'inherit', timeout: 900000 }); }

console.log('--- CLEANUP ---');
if (require('fs').existsSync('C:\\jdk17-tmp')) {
  console.log('removing stale C:\\jdk17-tmp ...');
  sh(`powershell -NoProfile -Command "Remove-Item 'C:\\jdk17-tmp' -Recurse -Force"`);
}
if (require('fs').existsSync('C:\\jdk17')) {
  console.log('removing stale C:\\jdk17 ...');
  sh(`powershell -NoProfile -Command "Remove-Item 'C:\\jdk17' -Recurse -Force"`);
}

console.log('--- EXTRACTING JDK 17 ---');
sh(`powershell -NoProfile -Command "Expand-Archive -Path '${tmp}\\jdk17.zip' -DestinationPath 'C:\\jdk17-tmp' -Force"`);
console.log('JDK dir:', require('fs').readdirSync('C:\\jdk17-tmp').join(', '));

console.log('--- EXTRACTING CMDLINE TOOLS ---');
sh(`powershell -NoProfile -Command "Expand-Archive -Path '${tmp}\\cmdtools.zip' -DestinationPath 'C:\\cmdtools' -Force"`);
console.log('CMDTOOLS dir:', require('fs').readdirSync('C:\\cmdtools').join(', '));

console.log('--- DONE ---');
