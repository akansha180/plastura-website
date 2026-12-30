// Downloads free Unsplash photos once. If one fails, a local photo is used instead.
import { mkdir, writeFile, copyFile, access } from 'node:fs/promises';
const list = {
  's-office': ['Pk9dZzdNdz8', 'office'], 's-shelf': ['f6bKycd4UFc', 'cabin'], 's-desk': ['nvzvOPQW0gc', 'cabin'], 's-meet': ['UUsQk_9bdR8', 'office'],
  's-resto': ['j0dAs1yodko', 'restaurant'], 's-cafe': ['O1NH3Sw8u8k', 'courtyard'], 's-bistro': ['VszC1eymfdI', 'bistro'], 's-chairs': ['HtzplV_Gikg', 'canteen'],
  's-hall': ['B9ir9qCmwY8', 'bluecafe'], 's-class': ['0rPuGQ5Wu7A', 'canteen'], 's-school': ['SBN9x6Tecxs', 'courtyard'], 's-desks': ['Y4pvI2pFkTY', 'canteen'],
};
await mkdir('public/images', { recursive: true });
for (const [name, [id, fallback]] of Object.entries(list)) {
  const file = `public/images/${name}.jpg`;
  if (await access(file).then(() => true, () => false)) continue;
  try {
    const r = await fetch(`https://unsplash.com/photos/${id}/download?w=1400`, { signal: AbortSignal.timeout(20000) });
    if (!r.ok || !r.headers.get('content-type')?.startsWith('image/')) throw new Error(r.status);
    await writeFile(file, Buffer.from(await r.arrayBuffer()));
    console.log('Downloaded', name);
  } catch {
    await copyFile(`public/images/${fallback}.jpg`, file);
    console.log('Used local photo for', name, '(delete the file to retry)');
  }
}
