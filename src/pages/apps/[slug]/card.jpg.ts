import type { APIContext } from 'astro';
import { appCard, deck } from '../../../lib/card';
import { getApps } from '../../../lib/catalog';

const apps = getApps();
const card = deck(apps, appCard);
export const getStaticPaths = () =>
  apps.map((app) => ({ params: { slug: app.slug } }));
export const GET = ({ params }: APIContext) =>
  card(apps.find((app) => app.slug === params.slug)!);
