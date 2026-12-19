import sharp from 'sharp'

const NOTE = 'M18 8 L40 4 L40 32 A7 6 0 1 1 36 26.4 L36 12 L22 14.6 L22 38 A7 6 0 1 1 18 32.4 Z'

const staff = [0, 1, 2, 3, 4]
  .map((i) => `<path d="M150 ${480 + i * 62}H874" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".9"/>`)
  .join('')

const cross =
  '<rect x="486" y="150" width="52" height="300" rx="10" fill="#E7B52E"/>' +
  '<rect x="424" y="228" width="176" height="52" rx="10" fill="#E7B52E"/>'

const notes =
  `<g transform="translate(317 438) scale(8)">` +
  `<path d="${NOTE}" fill="none" stroke="#0B4A9A" stroke-width="2" stroke-linejoin="round"/>` +
  `<path d="${NOTE}" fill="#fff"/></g>`

// scale = size of the drawing; 1 for the icon, 0.72 for the Android adaptive icon (safe zone)
const glyph = (s) =>
  `<g transform="translate(512 540) scale(${s}) translate(-512 -512)">${staff}${cross}${notes}</g>`

const svg = (withBackground, content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1683E8"/><stop offset="1" stop-color="#062B63"/>
    </linearGradient></defs>
    ${withBackground ? '<rect width="1024" height="1024" fill="url(#g)"/>' : ''}
    ${content}
  </svg>`

const jobs = {
  'assets/icon.png': svg(true, glyph(1)),
  'assets/adaptive-icon.png': svg(false, glyph(0.72)), // transparent background
  'assets/splash.png': svg(false, glyph(0.9)),         // transparent background
}

for (const [file, markup] of Object.entries(jobs)) {
  await sharp(Buffer.from(markup)).png().toFile(file)
  console.log('written', file)
}
