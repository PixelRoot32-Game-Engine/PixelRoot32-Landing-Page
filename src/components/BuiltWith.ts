/**
 * BuiltWith Component
 * Showcase section for community projects built with PixelRoot32
 */
import { i18n } from '../i18n';

const DEMOS_REPO_URL = 'https://github.com/PixelRoot32-Game-Engine/PixelRoot32-Demo-Projects';

/**
 * Accent classes are written out in full rather than interpolated, because
 * Tailwind scans source text for literal class names — a composed
 * `border-${accent}` never reaches the generated stylesheet.
 */
const ACCENTS = {
  primary: {
    border: 'hover:border-primary',
    badge: 'bg-panel border-border-ui',
    badgeText: 'text-primary',
    badgeSolid: 'bg-primary text-white',
    title: 'group-hover:text-primary',
    link: 'hover:text-primary',
  },
  secondary: {
    border: 'hover:border-secondary',
    badge: 'bg-panel border-border-ui',
    badgeText: 'text-secondary',
    badgeSolid: 'bg-secondary text-background',
    title: 'group-hover:text-secondary',
    link: 'hover:text-secondary',
  },
  retro: {
    border: 'hover:border-retro',
    badge: 'bg-panel border-border-ui',
    badgeText: 'text-retro',
    badgeSolid: 'bg-retro text-background',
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
 * the one that has to earn the scroll.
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

function projectCard(project: Project): string {
  const accent = ACCENTS[project.accent];

  return `<div class="group cursor-pointer">
        <div class="bg-surface border-2 border-border-ui ${accent.border} transition-all shadow-block hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-block-hover overflow-hidden relative aspect-square" data-builtwith-project="${project.slug}" role="button" tabindex="0" aria-label="${i18n.t(project.key)}">
          <img src="${project.image}" alt="${project.alt}" loading="lazy" class="absolute inset-0 w-full h-full object-cover" />
          <div class="absolute top-2 right-2 ${accent.badge} px-2 py-1 rounded-full border-2">
            <span class="text-[10px] font-mono font-bold ${accent.badgeText} uppercase">ESP32</span>
          </div>
          <div class="absolute bottom-0 left-0 right-0 h-44 p-6 flex flex-col overflow-hidden bg-background/85">
            <h3 class="text-xl font-bold mb-2 line-clamp-1 ${accent.title} transition-colors">${i18n.t(project.key)}</h3>
            <p class="text-sm text-text-muted line-clamp-3">${i18n.t(`${project.key}.description`)}</p>
            <div class="mt-auto pt-4 flex items-center gap-2 text-xs text-text-muted">
              <span class="font-mono uppercase tracking-wider">${i18n.t('builtwith.by')}</span>
              <span>•</span>
              <a href="${DEMOS_REPO_URL}/tree/main/${project.category}/${project.slug}" target="_blank" rel="noopener noreferrer" class="${accent.link} transition-colors font-mono">${i18n.t('builtwith.view')}</a>
            </div>
          </div>
        </div>
      </div>`;
}

export function BuiltWith(): string {
  return `<section id="built-with" class="py-24 bg-surface/30 border-y-2 border-border-ui">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="mb-16 text-center">
      <h2 class="font-display font-bold text-3xl lg:text-5xl mb-4 tracking-tight">${i18n.t('builtwith.title')}</h2>
      <p class="text-text-muted text-lg max-w-2xl mx-auto">${i18n.t('builtwith.subtitle')}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      ${PROJECTS.map(projectCard).join('\n      ')}
    </div>

    <div class="mt-12 text-center">
      <a href="${DEMOS_REPO_URL}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-surface border-2 border-border-ui hover:border-primary transition-colors shadow-block font-mono font-bold uppercase tracking-wider text-sm">
        ${i18n.t('builtwith.more_samples')}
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
        <span id="builtwith-image-modal-badge" class="inline-block rounded-full border-2 border-border-ui px-2 py-1 text-[10px] font-mono font-bold uppercase mb-4">ESP32</span>
        <h3 id="builtwith-image-modal-title" class="text-2xl font-bold mb-3"></h3>
        <p id="builtwith-image-modal-description" class="text-sm text-text-muted mb-6"></p>
        <div class="flex items-center gap-2 text-xs text-text-muted">
          <span class="font-mono">${i18n.t('builtwith.by')}</span>
          <span>•</span>
          <a id="builtwith-image-modal-link" href="#" target="_blank" rel="noopener noreferrer" class="font-mono transition-colors">${i18n.t('builtwith.view')}</a>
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

    modalBadge.className = `inline-block rounded-full border-2 border-transparent px-2 py-1 text-[10px] font-mono font-bold uppercase mb-4 ${accent.badgeSolid}`;
    modalLink.className = `font-mono transition-colors ${accent.link}`;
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
