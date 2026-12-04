$node = "C:\Program Files\nodejs\node.exe"
& $node -e "
try {
  const zustand = require('zustand');
  console.log('zustand loaded: ' + zustand);
  console.log('create:', zustand.create);
} catch(e) {
  console.log('zustand error: ' + e.message);
}
"