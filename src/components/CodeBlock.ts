/**
 * CodeBlock Component
 * Live code example section showing the API in action
 *
 * The two windows stay section-owned on purpose: `src/utils/version.ts` patches
 * `<span data-version-label>` / `<span data-version-pin>` inside the code at
 * runtime, and the shared `Code` component escapes every line, which would delete
 * those hooks and freeze the advertised version. The finish follows `DS / 08` —
 * L1 body, 40px `#545454` chrome bar, one 2px `#888888` frame, 20px body inset,
 * 13px/24px mono — while the snippet stays the source component's, not the
 * shortened one the section board draws (S2/S8).
 */
import { i18n } from '../i18n';

export function CodeBlock(): string {
  return `<section id="code" class="py-24 bg-surface/30 relative overflow-hidden">
  <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16">
    <div class="flex flex-col lg:flex-row lg:items-start gap-12">
      <div class="lg:w-1/2">
        <h2 class="font-display font-bold text-3xl lg:text-[52px] leading-[1.2] mb-6 tracking-tight">${i18n.t('code.title')}</h2>
        <p class="text-text-muted text-[17px] leading-relaxed max-w-[600px] mb-8">
          ${i18n.t('code.subtitle')}
        </p>
        <ul class="space-y-8">
          <li class="flex items-start gap-4">
            <span class="mt-1.5 w-3 h-3 bg-retro flex-shrink-0" aria-hidden="true"></span>
            <span class="text-[15px] leading-6">${i18n.t('code.feature1')}</span>
          </li>
          <li class="flex items-start gap-4">
            <span class="mt-1.5 w-3 h-3 bg-retro flex-shrink-0" aria-hidden="true"></span>
            <span class="text-[15px] leading-6">${i18n.t('code.feature2')}</span>
          </li>
          <li class="flex items-start gap-4">
            <span class="mt-1.5 w-3 h-3 bg-retro flex-shrink-0" aria-hidden="true"></span>
            <span class="text-[15px] leading-6">${i18n.t('code.feature3')}</span>
          </li>
        </ul>
      </div>

      <div class="lg:w-1/2 w-full space-y-4">
        <div class="bg-surface border-2 border-border-ui shadow-block overflow-hidden">
          <div class="h-10 px-4 flex items-center bg-chrome border-b-2 border-border-ui">
            <span class="font-mono text-xs font-bold text-white truncate">platformio.ini</span>
          </div>
          <div class="p-5 bg-surface font-mono text-[13px] leading-6 overflow-x-auto">
            <pre class="text-text-high"><span class="text-text-muted">; PixelRoot32 <span data-version-label>v1.17.0</span></span>
build_unflags = -std=gnu++11
build_flags =
    -std=gnu++17
    -fno-exceptions

lib_deps =
    gperez88/PixelRoot32-Game-Engine@<span data-version-pin>^1.17.0</span></pre>
          </div>
        </div>

        <div class="bg-surface border-2 border-border-ui shadow-block overflow-hidden">
          <div class="h-10 px-4 flex items-center bg-chrome border-b-2 border-border-ui">
            <span class="font-mono text-xs font-bold text-white truncate">main.cpp</span>
          </div>
          <div class="p-5 bg-surface font-mono text-[13px] leading-6 overflow-x-auto">
            <pre class="text-text-high"><span class="text-retro">#include</span> <span class="text-secondary">&lt;core/Engine.h&gt;</span>
<span class="text-retro">#include</span> <span class="text-secondary">&lt;graphics/DisplayConfig.h&gt;</span>
<span class="text-retro">#include</span> <span class="text-secondary">&lt;input/InputConfig.h&gt;</span>
<span class="text-retro">#include</span> <span class="text-secondary">&lt;audio/AudioConfig.h&gt;</span>

<span class="text-secondary">using namespace</span> pixelroot32;

<span class="text-text-muted">// Configure subsystems</span>
graphics::<span class="text-secondary">DisplayConfig</span> display = <span class="text-text-muted">/* ... */</span>;
input::<span class="text-secondary">InputConfig</span> input(<span class="text-secondary">3</span>, <span class="text-secondary">12</span>, <span class="text-secondary">14</span>, <span class="text-secondary">27</span>);
audio::<span class="text-secondary">AudioConfig</span> audio = <span class="text-text-muted">/* ... */</span>;

<span class="text-text-muted">// Dual-core when available: Core 0 (audio) + Core 1 (game)</span>
core::<span class="text-secondary">Engine</span> engine(display, input, audio);

<span class="text-secondary">void</span> <span class="text-secondary">setup</span>() {
    engine.<span class="text-secondary">init</span>();
    engine.<span class="text-secondary">setScene</span>(&gameScene);
}

<span class="text-secondary">void</span> <span class="text-secondary">loop</span>() {
    engine.<span class="text-secondary">run</span>(); <span class="text-text-muted">// Fixed 1/60s timestep</span>
}</pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;
}
