import fs from 'node:fs/promises';

const CLIENT_ID = process.env.LFS_CLIENT_ID;
const CLIENT_SECRET = process.env.LFS_CLIENT_SECRET;
const API_BASE = (process.env.LFS_API_BASE || 'https://api.lfs.net').replace(/\/+$/, '');

if (!CLIENT_ID || !CLIENT_SECRET) {
  throw new Error('Missing LFS_CLIENT_ID or LFS_CLIENT_SECRET secret.');
}

const tokenRes = await fetch('https://id.lfs.net/oauth2/access_token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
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
if (!token) throw new Error('No access_token returned from id.lfs.net');

const modsRes = await fetch(`${API_BASE}/vehiclemod`, {
  headers: { Authorization: `Bearer ${token}` },
});

if (!modsRes.ok) {
  throw new Error(`Vehicle mods request failed: ${modsRes.status} ${await modsRes.text()}`);
}

const raw = await modsRes.json();
const items = Array.isArray(raw) ? raw : (raw.data ?? []);
console.log(`Fetched ${items.length} vehicle mod entries.`);
if (items.length > 0) {
  console.log('Sample entry keys:', Object.keys(items[0]));
  console.log('Sample entry:', JSON.stringify(items[0]));
}

const payload = {
  updatedAt: new Date().toISOString(),
  count: items.length,
  mods: items,
};

await fs.writeFile('mods.json', JSON.stringify(payload), 'utf8');
