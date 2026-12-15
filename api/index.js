export default function handler(req, res) {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const city = decodeURIComponent(req.headers['x-vercel-ip-city'] || 'Desconhecida');
  const region = req.headers['x-vercel-ip-country-region'] || '';
  const lat = req.headers['x-vercel-ip-latitude'];
  const lon = req.headers['x-vercel-ip-longitude'];

  const mapsUrl = lat && lon
    ? `https://www.google.com/maps?q=${lat},${lon}`
    : 'Coordenadas indisponíveis';

  console.log(JSON.stringify({
    horario: new Date().toLocaleString('pt-BR', { timeZone: 'America/Fortaleza' }),
    ip,
    local: `${city} - ${region}`,
    maps: mapsUrl,
    dispositivo: req.headers['user-agent'],
  }, null, 2));

  res.redirect(302, 'https://www.instagram.com/cadmiel.mov');
}
