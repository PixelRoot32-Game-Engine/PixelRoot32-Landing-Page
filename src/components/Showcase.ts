/**
 * Showcase Component
 * Visual gallery comparing PC simulation vs ESP32 hardware
 *
 * Composition follows the source: one centred display line, no deck, then a
 * 2x1 frame grid with a title and a description under each frame. Finish
 * follows the `05 Showcase` board: 640x440 L1 plates (16:11), a 4px-inset black
 * media well, the abstract scene drawn inside it, a `Tag` naming the frame in
 * the top-left corner and a 12px `Badge` in the bottom-right. The scene is
 * decorative (`aria-hidden`); the label and the badge are not.
 */
import { i18n } from '../i18n';
import { Badge, Tag } from 'pixelroot32-components-landing-page';

interface FrameOptions {
  /** Frame label, drawn as the `DS / 07` tag in the well's top-left corner. */
  label: string;
  badgeLabel: string;
  subtitle: string;
  description: string;
}

/**
 * One frame: plate + well + decorative scene + label + badge, then the frame's
 * own title and description. The scene is a simple platformer level drawn in the
 * `05 Showcase` board's 632x432 well: stepped terrain with grass caps, a floating
 * platform, tree, bush, spikes, flag, player and coins, plus a `WORLD 1-1` HUD.
 * Every offset is a percentage of that well, so the plate can scale without the
 * composition drifting. The scene is decorative and carries no information.
 */
function frame({ label, badgeLabel, subtitle, description }: FrameOptions): string {
  return `<div>
        <div class="relative aspect-[16/11] bg-surface border-2 border-border-ui shadow-block">
          <div class="absolute inset-0.5 overflow-hidden bg-background">
            <div class="absolute inset-0" aria-hidden="true">
              <!-- sky -->
              <div class="absolute left-[39.56%] top-[16.2%] h-[3.24%] w-[15.19%] bg-panel"></div>
              <div class="absolute left-[42.09%] top-[12.96%] h-[3.24%] w-[10.13%] bg-panel"></div>
              <div class="absolute left-[74.37%] top-[24.07%] h-[2.78%] w-[11.39%] bg-panel"></div>
              <div class="absolute left-[76.58%] top-[21.3%] h-[2.78%] w-[6.96%] bg-panel"></div>

              <!-- terrain + floating platform -->
              <div class="absolute left-0 top-[74.54%] h-[25.46%] w-[31.65%] bg-palette-red-darker"></div>
              <div class="absolute left-[31.65%] top-[83.8%] h-[16.2%] w-[18.99%] bg-palette-red-darker"></div>
              <div class="absolute left-[68.04%] top-[71.76%] h-[28.24%] w-[20.57%] bg-palette-red-darker"></div>
              <div class="absolute left-[88.61%] top-[78.7%] h-[21.3%] w-[11.39%] bg-palette-red-darker"></div>
              <div class="absolute left-[33.23%] top-[48.61%] h-[7.87%] w-[31.65%] bg-palette-red-darker"></div>

              <!-- grass caps -->
              <div class="absolute left-0 top-[72.22%] h-[2.31%] w-[31.65%] bg-palette-green"></div>
              <div class="absolute left-[31.65%] top-[81.48%] h-[2.31%] w-[18.99%] bg-palette-green"></div>
              <div class="absolute left-[68.04%] top-[69.44%] h-[2.31%] w-[20.57%] bg-palette-green"></div>
              <div class="absolute left-[88.61%] top-[76.39%] h-[2.31%] w-[11.39%] bg-palette-green"></div>
              <div class="absolute left-[33.23%] top-[46.3%] h-[2.31%] w-[31.65%] bg-palette-green"></div>

              <!-- earth speckles -->
              <div class="absolute left-[3.16%] top-[78.7%] h-[1.85%] w-[1.27%] bg-palette-red-dark"></div>
              <div class="absolute left-[9.49%] top-[86.81%] h-[1.85%] w-[1.27%] bg-palette-red-dark"></div>
              <div class="absolute left-[17.41%] top-[81.02%] h-[1.85%] w-[1.27%] bg-palette-red-dark"></div>
              <div class="absolute left-[23.73%] top-[90.28%] h-[1.85%] w-[1.27%] bg-palette-red-dark"></div>
              <div class="absolute left-[36.39%] top-[51.85%] h-[1.85%] w-[1.27%] bg-palette-red-dark"></div>
              <div class="absolute left-[47.47%] top-[52.31%] h-[1.85%] w-[1.27%] bg-palette-red-dark"></div>
              <div class="absolute left-[58.23%] top-[50.93%] h-[1.85%] w-[1.27%] bg-palette-red-dark"></div>
              <div class="absolute left-[72.78%] top-[76.39%] h-[1.85%] w-[1.27%] bg-palette-red-dark"></div>
              <div class="absolute left-[79.11%] top-[83.33%] h-[1.85%] w-[1.27%] bg-palette-red-dark"></div>
              <div class="absolute left-[85.44%] top-[74.54%] h-[1.85%] w-[1.27%] bg-palette-red-dark"></div>

              <!-- tree -->
              <div class="absolute left-[6.65%] top-[57.41%] h-[14.81%] w-[2.22%] bg-palette-red-dark"></div>
              <div class="absolute left-[3.8%] top-[45.37%] h-[12.04%] w-[8.23%] bg-palette-green"></div>

              <!-- bush: one stepped dome, not three bars -->
              <svg class="absolute left-[70.57%] top-[61.11%] h-[8.33%] w-[12.03%] text-palette-green" viewBox="0 0 76 36" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path d="M0 36 V22 H6 V14 H12 V8 H20 V2 H34 V0 H42 V2 H56 V8 H64 V14 H70 V22 H76 V36 Z" fill="currentColor"/>
              </svg>

              <!-- spikes in the gap -->
              <svg class="absolute left-[52.22%] top-[94.91%] h-[5.09%] w-[12.97%] text-palette-grey-light" viewBox="0 0 82 22" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path d="M11 0 L22 22 L0 22 Z" fill="currentColor"/>
                <path d="M41 0 L52 22 L30 22 Z" fill="currentColor"/>
                <path d="M71 0 L82 22 L60 22 Z" fill="currentColor"/>
              </svg>

              <!-- flag -->
              <div class="absolute left-[94.94%] top-[58.8%] h-[17.59%] w-[0.95%] bg-palette-grey-light"></div>
              <svg class="absolute left-[95.57%] top-[58.8%] h-[4.63%] w-[4.43%] text-primary" viewBox="0 0 28 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path d="M0 0 L28 10 L0 20 Z" fill="currentColor"/>
              </svg>

              <!-- player + coins -->
              <div class="absolute left-[23.73%] top-[65.74%] h-[6.48%] w-[3.8%] bg-primary"></div>
              <div class="absolute left-[46.84%] top-[34.72%] h-[3.7%] w-[2.53%] bg-retro"></div>
              <div class="absolute left-[74.37%] top-[45.37%] h-[3.7%] w-[2.53%] bg-retro"></div>

              <!-- HUD -->
              <div class="absolute left-[75.95%] top-[3.7%] w-[22.15%] text-right font-mono text-[10px] font-bold leading-none text-secondary">WORLD 1-1</div>
            </div>
            ${Tag({ label, tone: 'version', className: 'absolute left-3 top-3 uppercase' })}
            ${Badge({ label: badgeLabel, tone: 'soon', className: 'absolute bottom-3 right-3' })}
          </div>
        </div>
        <div class="mt-6 px-4 text-left">
          <h3 class="text-xl font-bold leading-tight">${subtitle}</h3>
          <p class="mt-2 max-w-[600px] text-[15px] leading-[1.55] text-text-muted">${description}</p>
        </div>
      </div>`;
}

export function Showcase(): string {
  return `<section id="showcase" class="py-24 bg-surface/30">
  <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16">
    <h2 class="mb-40 text-center font-display font-bold text-3xl lg:text-[52px] leading-[1.2] tracking-tight">${i18n.t('showcase.title')}</h2>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- PC Simulation -->
      ${frame({
        label: i18n.t('showcase.pc.title'),
        badgeLabel: '60 FPS',
        subtitle: i18n.t('showcase.pc.subtitle'),
        description: i18n.t('showcase.pc.description')
      })}

      <!-- ESP32 Hardware -->
      ${frame({
        label: i18n.t('showcase.esp32.title'),
        badgeLabel: 'ST7735 / ST7789 / ILI9341',
        subtitle: i18n.t('showcase.esp32.subtitle'),
        description: i18n.t('showcase.esp32.description')
      })}
    </div>
  </div>
</section>`;
}
