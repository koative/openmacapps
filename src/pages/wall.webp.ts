import { getApps } from '../lib/catalog';
import { spriteSheet } from '../lib/tone';

/** Every app icon on one sheet, for the wall on the home page. Order: the catalog's, as in apps.json. */
export async function GET() {
  return new Response(new Uint8Array(await spriteSheet(getApps())), {
    headers: { 'Content-Type': 'image/webp' },
  });
}
