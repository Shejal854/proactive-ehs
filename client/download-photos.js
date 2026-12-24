// Saves the web photos into public/images so the site hosts them itself
import { readFile, writeFile } from 'node:fs/promises';
const photos = JSON.parse(await readFile(new URL('./src/photos.json', import.meta.url)));
for (const [name, url] of Object.entries(photos)) {
  const res = await fetch(url);
  if (!res.ok) { console.log(`${name}: not downloaded (${res.status}). Save it by hand from ${url}`); continue; }
  await writeFile(new URL(`./public/images/${name}.jpg`, import.meta.url), Buffer.from(await res.arrayBuffer()));
  console.log(`${name}: saved`);
}
