function chunkText(text, maxLen = 190) {
  const words = text.replace(/\s+/g, ' ').trim().split(' ');
  const chunks = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length > maxLen) {
      if (current) chunks.push(current.trim());
      current = w.slice(0, maxLen);
    } else {
      current = (current + ' ' + w).trim();
    }
  }
  if (current) chunks.push(current.trim());
  return chunks.slice(0, 8);
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const raw = String((req.query && req.query.text) || '').trim();
  const text = raw.slice(0, 1200);
  if (!text) {
    res.status(400).json({ error: 'Missing text query parameter' });
    return;
  }

  try {
    const lang = String((req.query && req.query.lang) || 'en-US').replace(/[^a-zA-Z-]/g, '') || 'en-US';
    const chunks = chunkText(text, 190);
    const buffers = [];
    for (const part of chunks) {
      const url = 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' +
        encodeURIComponent(lang) + '&q=' + encodeURIComponent(part);
      const r = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
        signal: AbortSignal.timeout(8000)
      });
      if (!r.ok) throw new Error('TTS upstream ' + r.status);
      buffers.push(Buffer.from(await r.arrayBuffer()));
    }
    const audio = Buffer.concat(buffers);
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=86400');
    res.status(200).send(audio);
  } catch (err) {
    res.status(502).json({ error: 'TTS stream unavailable' });
  }
};
