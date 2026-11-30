// Static hosts (GitHub Pages and others) return 404.html for unknown paths.
// Serving the app there lets React Router handle deep links like /rota-das-cortelhas/2014.
import fs from 'node:fs';
fs.copyFileSync('dist/index.html', 'dist/404.html');
console.log('dist/404.html written');
