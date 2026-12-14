// Relit chaque source et l'enregistre dans data/<id>.txt pour la page.
import { readFile, writeFile } from 'node:fs/promises';
const sources = JSON.parse(await readFile(new URL('./sources.json', import.meta.url)));
const out = new URL('../data/', import.meta.url);
const MAX = 2_000_000; // 2 Mo par source au plus
let ok = 0;
for (const s of sources) {
  try {
    const r = await fetch(s.u, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) PokeRadar/3.0', 'Accept-Language': 'fr-FR,fr' }, signal: AbortSignal.timeout(25000) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const t = await r.text();
    if (!t.trim()) throw new Error('vide');
    if (t.length > MAX) throw new Error('trop gros (' + t.length + ')'); // évite de gonfler le dépôt
    await writeFile(new URL(s.id + '.txt', out), t);
    ok++; console.log('ok', s.id, t.length);
  } catch (e) { console.log('échec', s.id, e.message); } // on garde l'ancienne copie
}
await writeFile(new URL('meta.json', out), JSON.stringify({ updatedAt: new Date().toISOString(), ok, total: sources.length }) + '\n');
