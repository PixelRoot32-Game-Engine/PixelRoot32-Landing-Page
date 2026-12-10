/**
 * Features Component
 * Technical deep-dive section with feature grid
 *
 * Six cards, deliberately: this section argues the platform floor and the
 * subsystems a game would otherwise have to write, not what the API contains.
 * The order is the argument. The first card answers "will it fit on my board"
 * and the second "how do I iterate" — the two questions that decide whether a
 * project starts at all. The remaining four are the parts of a 2D game that
 * are expensive to rebuild on a microcontroller: audio, physics, saves and
 * networking.
 *
 * Everything trimmed from it — the scene/actor hierarchy, the projection
 * internals, sprite formats, the UI toolkit, camera effects and the render
 * pipeline — is documented in full at docs.pixelroot32.org, which the link
 * below points at. The scene story is already carried by the hero and the
 * showcase, so repeating it here would spend a card on the least surprising
 * part of the engine.
 */
import { i18n } from '../i18n';
import { Button, Card, SectionHeader, icon } from 'pixelroot32-components-landing-page';

const DOCS_URL = 'https://docs.pixelroot32.org';

export function Features(): string {
  // `features.more` ships with a `→` inside a mono label, and JetBrains Mono has
  // no arrow (AGENTS.md §6.5): drop the character and let the shared glyph carry
  // it. Resolved per render, not at module scope, so a language switch re-reads it.
  const moreLabel = i18n.t('features.more').replace('\u2192', '').trim();

  return `<section id="features" class="py-24 bg-surface/30">
  <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16">
    ${SectionHeader({
      title: i18n.t('features.title'),
      deck: i18n.t('features.subtitle'),
      size: 'lg',
      className: 'mb-20'
    })}

    <!-- auto-rows-fr: grid rows size independently, so without it the row
         holding the longest description stands taller than the other.
         32px gaps both axes (board: cards at x 64/512/960, rows at y 1601/1833). -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-8 mb-16">
      <!-- 1. Memory floor first: "will it fit?" disqualifies every other engine
           on this class of hardware, so it has to be the first answer. -->
      ${Card({
        title: i18n.t('features.memory.title'),
        description: i18n.t('features.memory.description'),
        variant: 'primary',
        icon: icon('cpu', 'w-6 h-6')
      })}

      <!-- 2. Workflow second: a reader who accepts the memory budget immediately
           asks how the loop feels, and "no flashing" is the honest answer. -->
      ${Card({
        title: i18n.t('features.native.title'),
        description: i18n.t('features.native.description'),
        variant: 'retro',
        icon: icon('device-desktop', 'w-6 h-6')
      })}

      <!-- 3. Audio leads the subsystem cards: the latency figure is the one
           concrete number that separates this engine from a frame-synced toy. -->
      ${Card({
        title: i18n.t('features.audio.title'),
        description: i18n.t('features.audio.description'),
        variant: 'secondary',
        icon: icon('volume', 'w-6 h-6')
      })}

      <!-- 4. Physics after audio: both are fixed-step simulation problems, so
           the 1/60 s argument reinforces the timing story above it. -->
      ${Card({
        title: i18n.t('features.physics.title'),
        description: i18n.t('features.physics.description'),
        variant: 'primary',
        icon: icon('bolt', 'w-6 h-6')
      })}

      <!-- 5. Saves before networking: a single-player game needs persistence,
           and the 1.14.0 module is the newest thing the section can point at. -->
      ${Card({
        title: i18n.t('features.persistence.title'),
        description: i18n.t('features.persistence.description'),
        variant: 'retro',
        icon: icon('device-floppy', 'w-6 h-6')
      })}

      <!-- 6. Networking last: it is the most unusual capability here, and it
           reads as an extension of a finished game rather than a prerequisite. -->
      ${Card({
        title: i18n.t('features.networking.title'),
        description: i18n.t('features.networking.description'),
        variant: 'secondary',
        icon: icon('broadcast', 'w-6 h-6')
      })}
    </div>

    <div class="text-center">
      ${Button({
        label: `${moreLabel}${icon('arrow-right', 'w-4 h-4')}`,
        variant: 'outline',
        size: 'sm',
        // 280x48 reference link (board y 2097, 14px mono, mixed case). `bg-surface!`
        // forces the L1 fill over the outline preset's canvas; `normal-case` and
        // `text-[14px]!` beat the component's uppercase 13px label.
        className: 'w-[280px] h-12 gap-2 bg-surface! normal-case! text-[14px]!',
        href: DOCS_URL,
        target: '_blank'
      })}
    </div>
  </div>
</section>`;
}
