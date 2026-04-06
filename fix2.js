const fs = require('fs');
let c = fs.readFileSync('alugar.html', 'utf8');

c = c.replace(/<div\s+style="[^\"]*margin-top:80px;padding:56px 48px;background:var\(--color-dark-brown\);border-radius:20px;color:var\(--color-white\);[^\"]*">\s*<div\s+style="display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;">/g, '<div class="admin-block">\n          <div class="admin-grid">');

fs.writeFileSync('alugar.html', c);
console.log('Done replacement');
