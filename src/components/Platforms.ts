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
 * Deliberate deviation from the source component: the FPU cell writes `yes` / `no`
 * in 13px mono, as the board draws it, instead of the source's 24px panel well with
 * the check/cross glyph. Both words come from `platforms.table.yes` /
 * `platforms.table.no`, so the ES page does not leak English.
 */
import { i18n } from '../i18n';
import { SectionHeader } from 'pixelroot32-components-landing-page';

const NAME_CELL = 'px-4 align-middle text-[14px] font-medium text-white';
const VALUE_CELL = 'px-4 text-center align-middle font-mono text-[13px] text-text-muted';
const HEAD_CELL = 'px-4 align-middle font-mono text-[11px] font-bold uppercase tracking-wider text-white';

export function Platforms(): string {
  // Resolved per render, not at module scope, so a language switch re-reads them.
  const yes = i18n.t('platforms.table.yes');
  const no = i18n.t('platforms.table.no');

  return `<section id="platforms" class="py-24 relative overflow-hidden">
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
        <tbody>
          <tr class="h-[52px] border-b border-panel">
            <td class="${NAME_CELL}">ESP32 Classic</td>
            <td class="${VALUE_CELL} text-status-available">${yes}</td>
            <td class="${VALUE_CELL}">2</td>
            <td class="${VALUE_CELL}">Float</td>
            <td class="${VALUE_CELL}">DAC + I2S</td>
          </tr>
          <tr class="h-[52px] border-b border-panel">
            <td class="${NAME_CELL}">ESP32-S3</td>
            <td class="${VALUE_CELL} text-status-available">${yes}</td>
            <td class="${VALUE_CELL}">2</td>
            <td class="${VALUE_CELL}">Float</td>
            <td class="${VALUE_CELL}">I2S</td>
          </tr>
          <tr class="h-[52px] border-b border-panel">
            <td class="${NAME_CELL}">ESP32-C3</td>
            <td class="${VALUE_CELL} text-status-unsupported">${no}</td>
            <td class="${VALUE_CELL}">1</td>
            <td class="${VALUE_CELL}">Fixed16</td>
            <td class="${VALUE_CELL}">I2S</td>
          </tr>
          <tr class="h-[52px] border-b border-panel">
            <td class="${NAME_CELL}">ESP32-S2</td>
            <td class="${VALUE_CELL} text-status-unsupported">${no}</td>
            <td class="${VALUE_CELL}">1</td>
            <td class="${VALUE_CELL}">Fixed16</td>
            <td class="${VALUE_CELL}">I2S</td>
          </tr>
          <tr class="h-[52px] border-b border-panel">
            <td class="${NAME_CELL}">ESP32-C6</td>
            <td class="${VALUE_CELL} text-status-unsupported">${no}</td>
            <td class="${VALUE_CELL}">1</td>
            <td class="${VALUE_CELL}">Fixed16</td>
            <td class="${VALUE_CELL}">I2S</td>
          </tr>
          <tr class="h-[52px] border-b border-panel">
            <td class="${NAME_CELL}">Native (PC)</td>
            <td class="${VALUE_CELL} text-status-available">${yes}</td>
            <td class="${VALUE_CELL}">N</td>
            <td class="${VALUE_CELL}">Float</td>
            <td class="${VALUE_CELL}">SDL2</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="mt-3 max-w-2xl mx-auto text-center font-mono text-[11px] leading-tight text-palette-grey-mid">
      ${i18n.t('platforms.note')}
    </p>
  </div>
</section>`;
}
