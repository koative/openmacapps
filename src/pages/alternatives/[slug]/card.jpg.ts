import type { APIContext } from 'astro';
import { alternativeCard, deck } from '../../../lib/card';
import { getAlternatives } from '../../../lib/guides';

const entries = getAlternatives();
const card = deck(entries, alternativeCard);
export const getStaticPaths = () =>
  entries.map((entry) => ({ params: { slug: entry.slug } }));
export const GET = ({ params }: APIContext) =>
  card(entries.find((entry) => entry.slug === params.slug)!);
