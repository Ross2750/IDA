import fs from 'node:fs/promises';

const CLIENT_ID = process.env.LFS_CLIENT_ID;
const CLIENT_SECRET = process.env.LFS_CLIENT_SECRET;
const API_BASE = (process.env.LFS_API_BASE || 'https://api.lfs.net').replace(/\/+$/, '');
const HEADERS_BASE = { 'User-Agent': 'IDA-ModsCache/1.0' };

if (!CLIENT_ID || !CLIENT_SECRET) {
  throw new Error('Missing LFS_CLIENT_ID or LFS_CLIENT_SECRET secret.');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 1. Obtain OAuth2 token
const tokenRes = await fetch('https://id.lfs.net/oauth2/access_token', {
  method: 'POST',
  headers: { ...HEADERS_BASE, 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
  }),
});

if (!tokenRes.ok) {
  throw new Error(`Token request failed: ${tokenRes.status} ${await tokenRes.text()}`);
}

const { access_token: token } = await tokenRes.json();
if (!token) throw new Error('No access_token returned');
const authHeaders = { ...HEADERS_BASE, Authorization: `Bearer ${token}` };

// 2. Load existing mods.json for incremental updates
let prevMods = {};
try {
  const existing = JSON.parse(await fs.readFile('mods.json', 'utf8'));
  if (existing && typeof existing.mods === 'object' && !Array.isArray(existing.mods)) {
    prevMods = existing.mods;
  }
} catch {}

// 3. Fetch full mod index
const listRes = await fetch(`${API_BASE}/vehiclemod`, { headers: authHeaders });
if (!listRes.ok) {
  throw new Error(`Vehicle mods list failed: ${listRes.status} ${await listRes.text()}`);
}
const listJson = await listRes.json();
const items = Array.isArray(listJson) ? listJson : (listJson.data ?? []);
console.log(`Index returned ${items.length} mods.`);

const nextMods = {};
const toFetch = [];

for (const item of items) {
  const id = (item.id || '').toUpperCase();
  if (!id) continue;
  const cached = prevMods[id];
  if (cached && cached.v === item.version) {
    nextMods[id] = cached;
  } else {
    toFetch.push(item);
  }
}

console.log(`Reusing ${Object.keys(nextMods).length} cached, fetching ${toFetch.length} new/updated...`);

async function fetchModDetail(item) {
  const id = item.id.toUpperCase();
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(`${API_BASE}/vehiclemod/${id}`, { headers: authHeaders });
    if (res.status === 429 || res.status >= 500) {
      const waitMs = 1500 * (attempt + 1);
      await sleep(waitMs);
      continue;
    }
    if (!res.ok) {
      console.warn(`Skip ${id}: HTTP ${res.status}`);
      return;
    }
    const json = await res.json();
    const d = json.data || json;
    const vh = d.vehicle || {};
    nextMods[id] = {
      n: d.name || item.name || id,
      v: item.version ?? d.version ?? 1,
      ev: !!d.ev,
      s: vh.shiftType ?? 0,
      d: vh.drive ?? 0,
      t: vh.fuelTankSize ? Math.round(vh.fuelTankSize * 10) / 10 : 0,
      r: vh.maxPowerRpm ? Math.round(vh.maxPowerRpm) : 0,
      er: vh.evRedLine ? Math.round((vh.evRedLine * 30) / Math.PI) : 0,
      m: vh.mass ? Math.round(vh.mass) : 0,
    };
    return;
  }
  console.warn(`Give up on ${id} after retries`);
}

let idx = 0;
const CONCURRENCY = 4;
async function worker() {
  while (idx < toFetch.length) {
    const item = toFetch[idx++];
    await fetchModDetail(item);
    await sleep(100);
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

// Format one mod per line, sorted by ID
const sortedIds = Object.keys(nextMods).sort();
const lines = sortedIds.map((id, i) => {
  const comma = i < sortedIds.length - 1 ? ',' : '';
  return `    ${JSON.stringify(id)}: ${JSON.stringify(nextMods[id])}${comma}`;
});

const outJson =
`{
  "updatedAt": ${JSON.stringify(new Date().toISOString())},
  "count": ${sortedIds.length},
  "mods": {
${lines.join('\n')}
  }
}\n`;

await fs.writeFile('mods.json', outJson, 'utf8');
console.log(`Saved mods.json with ${sortedIds.length} mods.`);
