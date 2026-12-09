/**
 * BuiltWith Component
 * Showcase section for community projects built with PixelRoot32
 *
 * Composition is the source's: a centred section header, a 3x2 grid of square
 * project cards and one `View More Samples` link. The finish is the board's
 * (`odd/tasks/engine-impl/07-samples.png`): cards are L1 `#1A1A1A` with a 2px
 * accent border at rest and no shadow, each carries a black media well that
 * sits above a solid text panel (the copy never overlaps the screenshot).
 */
import { i18n } from '../i18n';
import { icon, SectionHeader } from 'pixelroot32-components-landing-page';

const DEMOS_REPO_URL = 'https://github.com/PixelRoot32-Game-Engine/PixelRoot32-Demo-Projects';

/**
 * Accent classes are written out in full rather than interpolated, because
 * Tailwind scans source text for literal class names — a composed
 * `border-${accent}` never reaches the generated stylesheet.
 *
 * The border is the accent at rest (the board draws each card in its own
 * accent), and the ESP32 pill follows it too. Black on `#CD2F50` is 4.1:1 and
 * banned, so the `primary` pill takes white text; the other two keep black.
 */
const ACCENTS = {
  primary: {
    border: 'border-primary',
    pill: 'bg-primary text-white',
    title: 'group-hover:text-primary',
    link: 'hover:text-primary',
  },
  secondary: {
    border: 'border-secondary',
    pill: 'bg-secondary text-black',
    title: 'group-hover:text-secondary',
    link: 'hover:text-secondary',
  },
  retro: {
    border: 'border-retro',
    pill: 'bg-retro text-black',
    title: 'group-hover:text-retro',
    link: 'hover:text-retro',
  },
} as const;

interface Project {
  /** Top-level directory in the demo projects repository holding the demo. */
  category: string;
  /** Directory name under `category` in the demo projects repository. */
  slug: string;
  /** i18n key stem; expects `<stem>` and `<stem>.description` to exist. */
  key: string;
  image: string;
  alt: string;
  accent: keyof typeof ACCENTS;
}

/**
 * Ordered strongest first: the grid reads left to right, and the first card is
 * the one that has to earn the scroll. Accents cycle red / orange / yellow, the
 * only three tones a card may use.
 */
const PROJECTS: Project[] = [
  {
    category: 'graphics',
    slug: 'iso_dungeon',
    key: 'builtwith.iso_dungeon',
    image: '/build_with/iso_dungeon-game.webp',
    alt: 'Iso Dungeon Demo',
    accent: 'primary',
  },
  {
    category: 'games',
    slug: 'top_down_city',
    key: 'builtwith.top_down_city',
    image: '/build_with/top_down_city-game.webp',
    alt: 'Top-Down City Game',
    accent: 'secondary',
  },
  {
    category: 'audio',
    slug: 'music_sequencer',
    key: 'builtwith.music_sequencer',
    image: '/build_with/music_sequencer-game.webp',
    alt: 'Music Sequencer Demo',
    accent: 'retro',
  },
  {
    category: 'games',
    slug: 'legend_of_clone',
    key: 'builtwith.legend_of_clone',
    image: '/build_with/legend_of_clone-game.webp',
    alt: 'Legend of Clone Game',
    accent: 'primary',
  },
  {
    category: 'games',
    slug: 'chess',
    key: 'builtwith.chess',
    image: '/build_with/chess-game.webp',
    alt: 'Chess Game',
    accent: 'secondary',
  },
  {
    category: 'games',
    slug: 'space_invaders',
    key: 'builtwith.space_invaders',
    image: '/build_with/space_invaders-game.webp',
    alt: 'Space Invaders Game',
    accent: 'retro',
  },
];

/**
 * `builtwith.view` / `builtwith.more_samples` ship with a trailing `→`, which
 * JetBrains Mono has no glyph for (AGENTS.md §6.5). Drop the character and let
 * the caller append the Tabler arrow instead.
 */
function labelWithoutArrow(label: string): string {
  return label.replace(/\s*→\s*$/, '');
}

function projectCard(project: Project): string {
  const accent = ACCENTS[project.accent];
  const title = i18n.t(project.key);

  return `<div class="group cursor-pointer">
        <div class="relative aspect-square overflow-hidden bg-surface border-2 ${accent.border} transition-shadow duration-200 hover:shadow-block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-retro" data-builtwith-project="${project.slug}" role="button" tabindex="0" aria-label="${title}">
          <img src="${project.image}" alt="${project.alt}" loading="lazy" class="absolute inset-0 h-full w-full object-cover" />
          <span class="absolute top-2 right-2 inline-flex h-7 min-w-[64px] items-center justify-center rounded-full px-3 text-[10px] font-mono font-bold uppercase leading-none ${accent.pill}">ESP32</span>
          <!-- The shipped card floats its copy over the capture: black at 80% plus a 2px blur, 176px tall. -->
          <div class="absolute bottom-0 left-0 right-0 flex h-44 flex-col overflow-hidden bg-background/80 px-6 py-6 backdrop-blur-[2px]">
            <h3 class="line-clamp-1 text-xl font-bold leading-[1.2] text-white transition-colors ${accent.title}">${title}</h3>
            <p class="mt-2 line-clamp-3 text-[15px] leading-[1.4] text-text-muted">${i18n.t(`${project.key}.description`)}</p>
            <div class="mt-auto flex items-center justify-center gap-2 pt-4 text-[11px] font-mono text-palette-grey-mid">
              <span>${i18n.t('builtwith.by')}</span>
              <span aria-hidden="true">•</span>
              <a href="${DEMOS_REPO_URL}/tree/main/${project.category}/${project.slug}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 transition-colors ${accent.link}">${labelWithoutArrow(i18n.t('builtwith.view'))}${icon('arrowRight', 'w-3 h-3')}</a>
            </div>
          </div>
        </div>
      </div>`;
}

export function BuiltWith(): string {
  return `<section id="built-with" class="py-24 bg-surface/30">
  <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16">
    ${SectionHeader({
      title: i18n.t('builtwith.title'),
      deck: i18n.t('builtwith.subtitle'),
      size: 'lg',
      className: 'mb-20'
    })}

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      ${PROJECTS.map(projectCard).join('\n      ')}
    </div>

    <div class="mt-12 text-center">
      <a href="${DEMOS_REPO_URL}" target="_blank" rel="noopener noreferrer" class="inline-flex h-12 w-[280px] items-center justify-center gap-2 bg-surface border-2 border-border-ui hover:border-primary transition-colors shadow-block font-mono font-bold text-[14px]">
        ${labelWithoutArrow(i18n.t('builtwith.more_samples'))}${icon('arrowRight', 'w-3 h-3')}
      </a>
    </div>
  </div>

  <!-- Image Modal.
       Full screen on purpose: the old centred dialog laid the description over
       the screenshot and both ended up squeezed. Here the image gets the stage
       and the copy gets a panel of its own; below the lg breakpoint they stack. -->
  <div id="builtwith-image-modal" class="fixed inset-0 z-[100] hidden bg-background/95" role="dialog" aria-modal="true" aria-labelledby="builtwith-image-modal-title">
    <button id="builtwith-image-modal-close" class="fixed top-4 right-4 z-[102] w-12 h-12 bg-surface border-2 border-border-ui hover:border-primary transition-all shadow-block flex items-center justify-center group">
      <svg class="w-6 h-6 text-text-muted group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
      </svg>
    </button>

    <div class="h-full w-full flex flex-col lg:flex-row">
      <div id="builtwith-image-stage" class="flex-1 min-h-0 flex items-center justify-center p-4 lg:p-10">
        <img id="builtwith-image-modal-img" src="" alt="" class="block h-full w-full object-contain" style="image-rendering: pixelated;" />
      </div>

      <aside class="shrink-0 w-full lg:w-[380px] xl:w-[440px] max-h-[45vh] lg:max-h-none overflow-y-auto bg-surface border-t-2 lg:border-t-0 lg:border-l-2 border-border-ui p-6 lg:p-8">
        <span id="builtwith-image-modal-badge" class="inline-flex h-7 min-w-[64px] items-center justify-center rounded-full px-3 text-[10px] font-mono font-bold uppercase leading-none bg-panel text-white mb-4">ESP32</span>
        <h3 id="builtwith-image-modal-title" class="text-2xl font-bold mb-3"></h3>
        <p id="builtwith-image-modal-description" class="text-sm text-text-muted mb-6"></p>
        <div class="flex items-center gap-2 text-xs text-text-muted">
          <span class="font-mono">${i18n.t('builtwith.by')}</span>
          <span>•</span>
          <a id="builtwith-image-modal-link" href="#" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-mono transition-colors">${labelWithoutArrow(i18n.t('builtwith.view'))}${icon('arrowRight', 'w-3 h-3')}</a>
        </div>
      </aside>
    </div>
  </div>
</section>`;
}

/**
 * Listeners from the previous render. `renderApp` rebuilds the whole page on
 * every language change, so without this the document-level Escape handler
 * would be registered again on each pass and never removed.
 */
let modalListeners: AbortController | null = null;

/**
 * Wires the fullscreen viewer for the project cards.
 *
 * Content comes from PROJECTS rather than a second lookup table, so a card and
 * its fullscreen view cannot describe the project differently.
 */
export function initBuiltWithImageModal(container: HTMLElement = document.body): void {
  const modal = container.querySelector<HTMLElement>('#builtwith-image-modal');
  if (!modal) return;

  modalListeners?.abort();
  modalListeners = new AbortController();
  const { signal } = modalListeners;

  // The modal is positioned against the viewport, so it has to escape the
  // section's stacking context. Drop any copy left by an earlier render first,
  // otherwise language switches accumulate duplicate ids in the body.
  document.querySelectorAll('#builtwith-image-modal').forEach((stale) => {
    if (stale !== modal) stale.remove();
  });
  document.body.appendChild(modal);

  const modalImg = modal.querySelector<HTMLImageElement>('#builtwith-image-modal-img');
  const modalTitle = modal.querySelector<HTMLElement>('#builtwith-image-modal-title');
  const modalDescription = modal.querySelector<HTMLElement>('#builtwith-image-modal-description');
  const modalLink = modal.querySelector<HTMLAnchorElement>('#builtwith-image-modal-link');
  const modalBadge = modal.querySelector<HTMLElement>('#builtwith-image-modal-badge');
  const closeBtn = modal.querySelector<HTMLElement>('#builtwith-image-modal-close');
  const stage = modal.querySelector<HTMLElement>('#builtwith-image-stage');

  if (!modalImg || !modalTitle || !modalDescription || !modalLink || !modalBadge || !closeBtn) return;

  const openModal = (project: Project): void => {
    const accent = ACCENTS[project.accent];

    modalImg.src = project.image;
    modalImg.alt = project.alt;
    modalTitle.textContent = i18n.t(project.key);
    modalDescription.textContent = i18n.t(`${project.key}.description`);

    modalBadge.className = `inline-flex h-7 min-w-[64px] items-center justify-center rounded-full px-3 text-[10px] font-mono font-bold uppercase leading-none mb-4 ${accent.pill}`;
    modalLink.className = `inline-flex items-center gap-1 font-mono transition-colors ${accent.link}`;
    modalLink.href = `${DEMOS_REPO_URL}/tree/main/${project.category}/${project.slug}`;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = (): void => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  container.querySelectorAll<HTMLElement>('[data-builtwith-project]').forEach((card) => {
    const project = PROJECTS.find((p) => p.slug === card.dataset.builtwithProject);
    if (!project) return;

    card.addEventListener(
      'click',
      (event) => {
        // The "View Project" anchor sits inside the card; let it navigate.
        if ((event.target as HTMLElement).closest('a')) return;
        openModal(project);
      },
      { signal },
    );

    card.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        openModal(project);
      },
      { signal },
    );
  });

  closeBtn.addEventListener('click', closeModal, { signal });
  // The stage is the empty area around the image: clicking it dismisses, but a
  // click on the image itself must not.
  stage?.addEventListener('click', (event) => {
    if (event.target === stage) closeModal();
  }, { signal });
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  }, { signal });

  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    },
    { signal },
  );
}
