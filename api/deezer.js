// api/deezer.js — Proxy Vercel hacia Deezer API (resuelve CORS)

export default async function handler(req, res) {
  const { q, limit = 30 } = req.query;

  const url = q
    ? `https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=${limit}`
    : `https://api.deezer.com/chart/0/tracks?limit=${limit}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
    res.status(200).json(data);
  } catch (error) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(502).json({ data: [], error: 'No se pudo contactar a Deezer' });
  }
}
