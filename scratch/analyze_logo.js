const fs = require('fs');
const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/logo.jpeg') {
    res.writeHead(200, {'Content-Type': 'image/jpeg'});
    res.end(fs.readFileSync('logo/1.jpeg'));
  } else if (req.url === '/results') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      console.log('--- LOGO COLOR RESULTS ---');
      console.log(body);
      res.writeHead(200);
      res.end('OK');
      setTimeout(() => process.exit(0), 500);
    });
  } else {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
      <!DOCTYPE html>
      <html>
      <body>
        <canvas id="canvas"></canvas>
        <script>
          const img = new Image();
          img.src = '/logo.jpeg';
          img.onload = () => {
            const canvas = document.getElementById('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            const data = ctx.getImageData(0, 0, img.width, img.height).data;
            const counts = {};
            for (let i = 0; i < data.length; i += 4) {
              const r = data[i], g = data[i+1], b = data[i+2];
              // quantization to group similar shades
              const qr = Math.round(r / 8) * 8;
              const qg = Math.round(g / 8) * 8;
              const qb = Math.round(b / 8) * 8;
              if ((qr > 235 && qg > 235 && qb > 235) || (qr < 20 && qg < 20 && qb < 20)) continue;
              const hex = '#' + [qr, qg, qb].map(x => x.toString(16).padStart(2, '0')).join('');
              counts[hex] = (counts[hex] || 0) + 1;
            }
            const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 20);
            fetch('/results', { method: 'POST', body: JSON.stringify(sorted, null, 2) });
          };
        </script>
      </body>
      </html>
    `);
  }
});

server.listen(9999, () => {
  console.log('Server started on port 9999');
});
