/**
 * Platforms Component
 * Comparison table showing supported platforms and their capabilities
 *
 * Section-owned table (S8/D3): the shared `Table` contract (`DS / 10`) carries an
 * Inter lead, zebra rows and a primary-accent total row, and the board draws none
 * of the three — `06 Platforms` is a flat grid of five equal columns with one 1px
 * rule per row. Composition comes from the source (`w-full` table, centred header),
 * finish from the board.
 *
 * The FPU cell writes `yes` / `no` in 13px mono, as the board draws it, and the board
 * colours the word: `yes` in `#59B459`, `no` in `#888888`. The tone lives on the cell
 * alone — a `text-text-muted` on the shared class would win by stylesheet order and
 * grey the word out, which is what shipped until session 19. Both words come from
 * `platforms.table.yes` / `platforms.table.no`, so the ES page does not leak English.
 */
import { i18n } from '../i18n';
import { SectionHeader } from 'pixelroot32-components-landing-page';

const NAME_CELL = 'px-4 align-middle text-[14px] font-medium text-white';
const VALUE_CELL = 'px-4 text-center align-middle font-mono text-[13px]';
const MUTED = 'text-text-muted';
const YES = 'text-status-available';
const NO = 'text-status-unsupported';
const HEAD_CELL = 'px-4 align-middle font-mono text-[11px] font-bold uppercase tracking-wider text-white';

interface PlatformRow {
  name: string;
  fpu: 'yes' | 'no';
  cores: string;
  scalar: string;
  audio: string;
}

const ROWS: PlatformRow[] = [
  { name: 'ESP32 Classic', fpu: 'yes', cores: '2', scalar: 'Float', audio: 'DAC + I2S' },
  { name: 'ESP32-S3', fpu: 'yes', cores: '2', scalar: 'Float', audio: 'I2S' },
  { name: 'ESP32-C3', fpu: 'no', cores: '1', scalar: 'Fixed16', audio: 'I2S' },
  { name: 'ESP32-S2', fpu: 'no', cores: '1', scalar: 'Fixed16', audio: 'I2S' },
  { name: 'ESP32-C6', fpu: 'no', cores: '1', scalar: 'Fixed16', audio: 'I2S' },
  { name: 'Native (PC)', fpu: 'yes', cores: 'N', scalar: 'Float', audio: 'SDL2' }
];

export function Platforms(): string {
  // Resolved per render, not at module scope, so a language switch re-reads them.
  const yes = i18n.t('platforms.table.yes');
  const no = i18n.t('platforms.table.no');

  const rowsHTML = ROWS.map((row) => {
    const isYes = row.fpu === 'yes';
    return `
          <tr class="h-[52px] border-b border-panel">
            <td class="${NAME_CELL}">${row.name}</td>
            <td class="${VALUE_CELL} ${isYes ? YES : NO}">${isYes ? yes : no}</td>
            <td class="${VALUE_CELL} ${MUTED}">${row.cores}</td>
            <td class="${VALUE_CELL} ${MUTED}">${row.scalar}</td>
            <td class="${VALUE_CELL} ${MUTED}">${row.audio}</td>
          </tr>`;
  }).join('');

  return `<section id="platforms" class="py-24 bg-surface/30 relative overflow-hidden">
  <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16">
    ${SectionHeader({
      title: i18n.t('platforms.title'),
      deck: i18n.t('platforms.subtitle'),
      size: 'lg',
      className: 'mb-16'
    })}

    <div class="overflow-x-auto">
      <table class="w-full table-fixed border-collapse">
        <thead>
          <tr class="h-12 bg-chrome">
            <th scope="col" class="w-1/5 ${HEAD_CELL} text-left">${i18n.t('platforms.table.platform')}</th>
            <th scope="col" class="w-1/5 ${HEAD_CELL} text-center">${i18n.t('platforms.table.fpu')}</th>
            <th scope="col" class="w-1/5 ${HEAD_CELL} text-center">${i18n.t('platforms.table.cores')}</th>
            <th scope="col" class="w-1/5 ${HEAD_CELL} text-center">${i18n.t('platforms.table.scalar')}</th>
            <th scope="col" class="w-1/5 ${HEAD_CELL} text-center">${i18n.t('platforms.table.audio')}</th>
          </tr>
        </thead>
        <tbody>${rowsHTML}
        </tbody>
      </table>
    </div>

    <p class="mt-3 max-w-2xl mx-auto text-center font-mono text-[11px] leading-tight text-palette-grey-mid">
      ${i18n.t('platforms.note')}
    </p>
  </div>
</section>`;
}
