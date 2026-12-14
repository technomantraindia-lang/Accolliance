const fs = require('fs');
const jpeg = require('jpeg-js');

const jpegData = fs.readFileSync('logo/1.jpeg');
const rawImageData = jpeg.decode(jpegData, { useTolerantUnknown: true });

console.log('Image dimensions:', rawImageData.width, 'x', rawImageData.height);

const counts = {};
const data = rawImageData.data;

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];

  // Ignore background whites / grays / blacks
  if ((r > 230 && g > 230 && b > 230) || (r < 25 && g < 25 && b < 25)) {
    continue;
  }

  // Quantize slightly to group similar pixels
  const qr = Math.round(r / 4) * 4;
  const qg = Math.round(g / 4) * 4;
  const qb = Math.round(b / 4) * 4;

  const hex = '#' + [qr, qg, qb].map(x => x.toString(16).padStart(2, '0')).join('');
  counts[hex] = (counts[hex] || 0) + 1;
}

const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 25);
console.log('--- EXACT DOMINANT NON-WHITE/NON-BLACK COLORS IN LOGO ---');
sorted.forEach(([hex, count]) => {
  console.log(`HEX: ${hex} | Count: ${count}`);
});
