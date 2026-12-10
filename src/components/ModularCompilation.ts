/**
 * Modular Compilation Component
 * Shows modular compilation flags and memory savings
 *
 * The table stays section-owned on purpose: the shared `Table` contract (Inter
 * lead, zebra rows, primary total) cannot express this board's per-cell tones,
 * mono figures and column widths (feature spec S8 / decision D3).
 */
import { i18n } from '../i18n';
import { SectionHeader } from 'pixelroot32-components-landing-page';

interface ModularRow {
  /** i18n key for the subsystem name. */
  name: string;
  ram: string;
  flash: string;
  flag: string;
}

/**
 * Every number comes from scripts/modular_size_results.json in the engine repo
 * (1.14.0, measured 2026-11-04): esp32dev, 128x128 bench scene with each
 * subsystem's symbols linked. Audio RAM includes the sizeof(ESP32AudioScheduler)
 * heap (ApuCore); not task/DMA.
 */
const ROWS: ModularRow[] = [
  { name: 'modular.audio', ram: '~17 KB', flash: '~26 KB', flag: 'PIXELROOT32_ENABLE_AUDIO' },
  { name: 'modular.physics', ram: '~8 KB', flash: '~8 KB', flag: 'PIXELROOT32_ENABLE_PHYSICS' },
  { name: 'modular.ui', ram: '<1 KB', flash: '~4 KB', flag: 'PIXELROOT32_ENABLE_UI_SYSTEM' },
  { name: 'modular.particles', ram: '~1 KB', flash: '~1 KB', flag: 'PIXELROOT32_ENABLE_PARTICLES' },
  { name: 'modular.networking', ram: '~2 KB', flash: '~5 KB', flag: 'PIXELROOT32_ENABLE_NETWORKING' },
  { name: 'modular.persistence', ram: '<1 KB', flash: '~1 KB', flag: 'PIXELROOT32_ENABLE_PERSISTENCE' }
];

const BENEFITS = [
  { title: 'modular.benefit1.title', description: 'modular.benefit1.description' },
  { title: 'modular.benefit2.title', description: 'modular.benefit2.description' },
  { title: 'modular.benefit3.title', description: 'modular.benefit3.description' }
];

const CELL = 'h-11 px-4 align-middle';
const FIGURE = `${CELL} text-center font-mono text-[13px] text-text-muted whitespace-nowrap`;
const HEAD_CELL = 'h-12 px-4 align-middle font-mono text-[11px] font-bold uppercase tracking-wider text-white';

function moduleRow(row: ModularRow): string {
  return `<tr>
              <td class="${CELL} font-medium text-sm text-white">${i18n.t(row.name)}</td>
              <td class="${FIGURE}">${row.ram}</td>
              <td class="${FIGURE}">${row.flash}</td>
              <td class="${CELL} font-mono text-[11px] text-retro whitespace-nowrap">${row.flag}</td>
            </tr>`;
}

function benefitCard(titleKey: string, descriptionKey: string): string {
  return `<article class="min-h-[140px] bg-background border-2 border-border-ui p-6">
          <h3 class="mb-2 text-lg font-bold text-white">${i18n.t(titleKey)}</h3>
          <p class="text-sm leading-normal text-text-muted">${i18n.t(descriptionKey)}</p>
        </article>`;
}

export function ModularCompilation(): string {
  return `<section id="modular" class="py-24 bg-surface/30 relative overflow-hidden">
  <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16">
    ${SectionHeader({
      title: i18n.t('modular.title'),
      deck: i18n.t('modular.subtitle'),
      size: 'lg',
      className: 'mb-16'
    })}

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <!-- Memory Savings Table -->
      <div class="overflow-x-auto">
        <table class="w-full min-w-[600px] table-fixed border-collapse">
          <colgroup>
            <col class="w-[24%]" />
            <col class="w-[19%]" />
            <col class="w-[19%]" />
            <col class="w-[38%]" />
          </colgroup>
          <thead>
            <tr class="bg-chrome">
              <th class="${HEAD_CELL} text-left">${i18n.t('modular.table.subsystem')}</th>
              <th class="${HEAD_CELL} text-center">${i18n.t('modular.table.ram')}</th>
              <th class="${HEAD_CELL} text-center">${i18n.t('modular.table.flash')}</th>
              <th class="${HEAD_CELL} text-left">${i18n.t('modular.table.flag')}</th>
            </tr>
          </thead>
          <!--
            Every row states what the module costs to have compiled in, measured
            against the same build without it. The four default-on modules are
            turned off one at a time from the full build; networking and
            persistence default to off, so theirs is the enabled build minus the
            full one. Both directions describe the same thing, which is why the
            rows share one table instead of a separate block.
          -->
          <tbody class="divide-y divide-panel">
            ${ROWS.map(moduleRow).join('\n            ')}
            <tr class="border-b border-panel">
              <td class="${CELL} font-medium text-sm text-retro whitespace-nowrap">${i18n.t('modular.all')}</td>
              <td class="${FIGURE}">~28 KB</td>
              <td class="${FIGURE}">~43 KB</td>
              <td class="${CELL} font-mono text-[11px] text-border-ui">${i18n.t('modular.all_flags')}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Benefits -->
      <div class="space-y-6">
        ${BENEFITS.map((benefit) => benefitCard(benefit.title, benefit.description)).join('\n        ')}
      </div>
    </div>

    <p class="mt-6 max-w-[768px] text-[12px] leading-[1.5] text-border-ui">${i18n.t('modular.method')}</p>
  </div>
</section>`;
}
