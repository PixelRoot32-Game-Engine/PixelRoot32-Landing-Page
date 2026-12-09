/**
 * Pixel icons.
 *
 * Every sprite is drawn on an 8x8 grid of `<rect>` units and rendered with
 * `shape-rendering="crispEdges"`, so it stays blocky at any size. Single-tone
 * sprites use `currentColor` and inherit the surrounding text colour; the
 * caller sizes them with a class (multiples of 8 read best).
 *
 * The same module is the source for both landing pages.
 */

export type IconName =
  | 'chip'
  | 'monitor'
  | 'speaker'
  | 'bolt'
  | 'save'
  | 'signal'
  | 'check'
  | 'cross'
  | 'arrowRight'
  | 'grid'
  | 'tilemap';

/** One string per row, `#` is a filled pixel, `.` is empty. */
const SPRITES: Record<IconName, string[]> = {
  chip: [
    '.######.',
    '#......#',
    '#.####.#',
    '#.#..#.#',
    '#.#..#.#',
    '#.####.#',
    '#......#',
    '.######.',
  ],
  monitor: [
    '########',
    '#......#',
    '#......#',
    '#......#',
    '########',
    '...##...',
    '..####..',
    '........',
  ],
  speaker: [
    '....#...',
    '...##...',
    '..###.#.',
    '.######.#',
    '..###.#.',
    '...##...',
    '....#...',
    '........',
  ],
  bolt: [
    '.....##.',
    '....##..',
    '...##...',
    '..######',
    '.....##.',
    '....##..',
    '...##...',
    '..##....',
  ],
  save: [
    '########',
    '#.#...#.',
    '#.#...#.',
    '#.#####.',
    '#......#',
    '#.####.#',
    '#.####.#',
    '########',
  ],
  signal: [
    '...##...',
    '..#..#..',
    '.#.##.#.',
    '..####..',
    '...#....',
    '...#....',
    '...#....',
    '........',
  ],
  check: [
    '........',
    '......##',
    '.....##.',
    '....##..',
    '#..##...',
    '##.#....',
    '.###....',
    '..#.....',
  ],
  cross: [
    '##....##',
    '.##..##.',
    '..####..',
    '...##...',
    '..####..',
    '.##..##.',
    '##....##',
    '........',
  ],
  arrowRight: [
    '........',
    '.....#..',
    '......#.',
    '#######.',
    '......#.',
    '.....#..',
    '........',
    '........',
  ],
  grid: [
    '#.#.#.#.',
    '........',
    '#.#.#.#.',
    '........',
    '#.#.#.#.',
    '........',
    '#.#.#.#.',
    '........',
  ],
  tilemap: [
    '###..###',
    '#.#..#.#',
    '###..###',
    '........',
    '###..###',
    '#.#..#.#',
    '###..###',
    '........',
  ],
};

function rects(rows: string[]): string {
  return rows
    .flatMap((row, y) =>
      Array.from(row).map((cell, x) =>
        cell === '#'
          ? `<rect x="${x}" y="${y}" width="1" height="1"></rect>`
          : ''
      )
    )
    .join('');
}

export function icon(name: IconName, className = 'w-6 h-6'): string {
  return `<svg class="${className}" viewBox="0 0 8 8" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true" focusable="false">${rects(SPRITES[name])}</svg>`;
}
