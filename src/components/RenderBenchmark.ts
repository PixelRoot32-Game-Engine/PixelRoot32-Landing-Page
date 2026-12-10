/**
 * Render Benchmark Component
 * The 1.17.0 render numbers, measured on hardware with tools/render_baseline_probe
 *
 * This section is the evidence for the sentence in `Features` that names dirty
 * regions, the partial present by row bands and the static tilemap caches as
 * opt-in. It therefore sits right after that section.
 *
 * Three cards, one sentence each, and one link: the probe README holds the
 * boards, the panels and the raw rows. Nothing that needs a paragraph belongs
 * here. `scroll` stays flat on purpose, so the other two rows cannot be read as
 * a general frame-rate claim.
 */
import { i18n } from '../i18n';
import { Button, Card, SectionHeader, icon } from 'pixelroot32-components-landing-page';

const PROBE_URL = 'https://github.com/PixelRoot32-Game-Engine/PixelRoot32-Game-Engine/tree/main/tools/render_baseline_probe';

export function RenderBenchmark(): string {
  // Same reason as `Features`: the label ships with a `->` inside a mono face
  // only when the copy has one. Resolved per render, so a language switch re-reads it.
  const linkLabel = i18n.t('bench.link').replace(/\u2192/g, '').trim();

  return `<section id="render-benchmark" class="py-24">
  <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16">
    ${SectionHeader({
      title: i18n.t('bench.title'),
      deck: i18n.t('bench.subtitle'),
      size: 'lg',
      className: 'mb-16'
    })}

    <!-- auto-rows-fr: the three descriptions differ in length, and without it the
         row holding the longest one stands taller than the other two. -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-8">
      ${Card({
        title: i18n.t('bench.still.title'),
        description: i18n.t('bench.still.description'),
        variant: 'primary',
        icon: icon('monitor', 'w-6 h-6')
      })}
      ${Card({
        title: i18n.t('bench.scroll.title'),
        description: i18n.t('bench.scroll.description'),
        variant: 'secondary',
        icon: icon('arrows-maximize', 'w-6 h-6')
      })}
      ${Card({
        title: i18n.t('bench.iso.title'),
        description: i18n.t('bench.iso.description'),
        variant: 'retro',
        icon: icon('grid-dots', 'w-6 h-6')
      })}
    </div>

    <!-- One line for the two panels and their SPI clocks: a frame rate means little
         without the panel it drives. -->
    <p class="mt-8 mx-auto max-w-3xl text-center text-sm text-text-muted leading-relaxed">
      ${i18n.t('bench.panels')}
    </p>

    <div class="mt-8 text-center">
      ${Button({
        label: `${linkLabel}${icon('arrow-right', 'w-4 h-4')}`,
        variant: 'outline',
        size: 'sm',
        className: 'h-12 gap-2 bg-surface! normal-case! text-[14px]!',
        href: PROBE_URL,
        target: '_blank'
      })}
    </div>
  </div>
</section>`;
}
