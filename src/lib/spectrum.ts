import type { categories } from './catalog';
import { categorySlug } from './collections';

type Category = (typeof categories)[number];

/**
 * The eleven categories in the order of the mark: clockwise from the open slot.
 * `ink` is the text colour that reads on the category's own field.
 */
export const spectrum: { category: Category; color: string; ink: string }[] = [
  { category: 'Media', color: '#fb4b3a', ink: '#111214' },
  { category: 'Games', color: '#ff8424', ink: '#111214' },
  { category: 'Writing', color: '#ffb000', ink: '#111214' },
  { category: 'Education', color: '#f4d61c', ink: '#111214' },
  { category: 'Utilities', color: '#9bd32b', ink: '#111214' },
  { category: 'Privacy & security', color: '#33bd57', ink: '#111214' },
  { category: 'Internet', color: '#14c3a8', ink: '#111214' },
  { category: 'Productivity', color: '#23b5f3', ink: '#111214' },
  { category: 'Developer tools', color: '#2a62f4', ink: '#ffffff' },
  { category: 'AI', color: '#7648ee', ink: '#ffffff' },
  { category: 'Design', color: '#f25cae', ink: '#111214' },
];

export const categoryTone = (category: Category) =>
  spectrum.find((entry) => entry.category === category)!;
export const categoryStyle = (category: Category) => {
  const { color, ink } = categoryTone(category);
  return `--field:${color};--on-field:${ink}`;
};
export { categorySlug };

/**
 * The mark: the rim of a 4 × 4 grid is twelve tiles. Eleven are the categories and
 * the twelfth, top right, stays open. Column and row of each tile, clockwise from there.
 */
export const markCells: [column: number, row: number][] = [
  [3, 1],
  [3, 2],
  [3, 3],
  [2, 3],
  [1, 3],
  [0, 3],
  [0, 2],
  [0, 1],
  [0, 0],
  [1, 0],
  [2, 0],
];
export const openCell: [number, number] = [3, 0];
