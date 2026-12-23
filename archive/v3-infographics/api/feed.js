const air = require('../air.json');
const ids = 'KATL,KORD,KDFW,KDEN,KLAX,KJFK,KSFO,KMIA';

const DESK_QUERIES = {
  HIRING: [
    ['DL', '"airline pilot hiring" OR "pilot shortage" OR "First Officer" airline'],
    ['WN', '"Southwest Airlines" pilot OR "Destination 225" OR SWAPA'],
    ['UA', '"United Airlines" pilot hiring OR Aviate']
  ],
  FLEET: [
    ['WN', '"Boeing 737 MAX" "Southwest Airlines"'],
    ['UA', '"United Airlines" A321neo OR "737 MAX" OR fleet'],
    ['DL', '"Delta Air Lines" Airbus OR fleet OR route']
  ],
  FAA: [
    ['AA', '"FAA" aviation safety OR "ROTOR Act" OR ADS-B'],
    ['DL', '"FAA" airline air traffic control']
  ]
};

const read = async url => {
  const r = await fetch(url, { signal: AbortSignal.timeout(7500) });
  if (!r.ok) throw Error(r.status);
  return r.text();
};

const decode = s => s
  .replace(/<!\[CDATA\[|\]\]>/g, '')
  .replace(/&quot;/g, '"')
  .replace(/&apos;|&#39;/g, "'")
  .replace(/&amp;/g, '&')
  .trim();

async function collect(code) {
  const time = Date.now();
  if (code === 'WX') {
    const data = JSON.parse(await read('https://aviationweather.gov/api/data/metar?ids=' + ids + '&format=json'));
    const items = data
      .filter(a => a.icaoId && a.fltCat && a.reportTime)
      .map(a => [a.icaoId, a.fltCat, a.temp, a.reportTime]);
    if (!items.length) throw Error('No METAR items');
    return { time, items };
  }

  let queries = [];
  if (DESK_QUERIES[code]) {
    queries = DESK_QUERIES[code].map(([id, q]) => [id, q, true]);
  } else {
    const rows = code === 'TOP' ? air.slice(0, 6) : air.filter(a => a[0] === code);
    if (!rows.length) throw Error('Unknown feed code');
    queries = rows.map(([id, name]) => [id, '"' + name + '"', false]);
  }

  const items = [];
  await Promise.allSettled(queries.map(async ([id, q]) => {
    const xml = await read('https://news.google.com/rss/search?q=' + encodeURIComponent(q) + '&hl=en-US&gl=US&ceid=US:en');
    let count = 0;
    for (const [block] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
      const tag = name => decode(block.match(new RegExp('<' + name + '[^>]*>(.*?)</' + name + '>'))?.[1] || '');
      let title = tag('title'), source = tag('source'), date = Date.parse(tag('pubDate')), link = tag('link');
      if (!title || !source || !date || date > time + 60000 || !link.startsWith('https://')) continue;
      if (title.endsWith(' - ' + source)) title = title.slice(0, -source.length - 3);
      if (/stock price|price target|shares of|holdings|class action/i.test(title)) continue;
      items.push({ id, desk: DESK_QUERIES[code] ? code : undefined, title, source, date, link });
      if (++count === (code === 'TOP' ? 6 : 18)) break;
    }
  }));

  if (!items.length) throw Error('Empty RSS result');
  return {
    time,
    items: items
      .sort((a, b) => b.date - a.date)
      .filter((a, i, l) => l.findIndex(b => b.title === a.title) === i)
  };
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const data = await collect(req.query.code || 'TOP');
    res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=600');
    res.json(data);
  } catch {
    res.status(503).json({ error: 'Feed unavailable' });
  }
};
module.exports.collect = collect;
