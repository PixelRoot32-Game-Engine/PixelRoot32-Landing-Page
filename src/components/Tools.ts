/**
 * Tools Component
 * Showcase section for PixelRoot32 developer tools
 *
 * Composition is the source file's: centred header, a 2-column card grid, a
 * 16:9 media block with the real capture, and the full-screen image modal. The
 * finish is the `09 Tools` board's and lives in the shared `MediaCard`: L1 surface,
 * 2px `#888` border, hard black `4,4` offset, 6px accent strip, the 74x22
 * `Available` pill, and the mono technical scale (12px description, 11px retro
 * links, 10px by-line). This file only supplies the copy, the captures and the
 * modal behaviour.
 */
import { i18n } from '../i18n';
import { MediaCard, SectionHeader, icon } from 'pixelroot32-components-landing-page';

/**
 * `tools.view` / `tools.learn_more` ship with a `→` inside a mono label and
 * JetBrains Mono has no arrow (AGENTS.md §6.5): drop the character and let the
 * shared glyph carry it. Resolved per render, not at module scope, so a language
 * switch re-reads it.
 */
const stripArrow = (label: string): string => label.replace('\u2192', '').trim();

export function Tools(): string {
  const viewLabel = stripArrow(i18n.t('tools.view'));
  const learnMoreLabel = stripArrow(i18n.t('tools.learn_more'));

  return `<section id="tools" class="py-24 bg-surface/30">
  <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16">
    ${SectionHeader({
      title: i18n.t('tools.title'),
      deck: i18n.t('tools.subtitle'),
      size: 'lg',
      className: 'mb-20'
    })}

    <!-- 32px column gap (board: 640-wide cards at x 64 / 736). The board's card
         offset is #000000, not the grey canvas offset, so it stays a quiet edge
         on the band — that is what the proposal draws. -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      ${MediaCard({
        title: i18n.t('tools.sprite_compiler.title'),
        description: i18n.t('tools.sprite_compiler.description'),
        media: {
          src: '/tools/sprite-compiler.webp',
          alt: 'PixelRoot32 Sprite Compiler',
          position: 'top left',
          overlayClassName: 'bg-primary/5 group-hover:bg-transparent transition-colors',
          clickable: true
        },
        mediaAttributes: { 'data-tool-image': 'sprite-compiler' },
        badge: { label: i18n.t('tools.available') },
        link: {
          label: viewLabel,
          href: 'https://github.com/PixelRoot32-Game-Engine/PixelRoot32-Sprite-Sheet-Compiler',
          icon: icon('arrowRight', 'w-3 h-3')
        },
        byline: i18n.t('tools.by'),
        accent: 'secondary'
      })}

      ${MediaCard({
        title: i18n.t('tools.tilemap_editor.title'),
        description: i18n.t('tools.tilemap_editor.description'),
        media: {
          src: '/tools/tilemap-editor.webp',
          alt: 'PixelRoot32 Tilemap Editor',
          position: 'top left',
          imageClassName: 'grayscale-[0.2]',
          overlayClassName: 'bg-background/30 group-hover:bg-background/10 transition-colors',
          clickable: true
        },
        mediaAttributes: { 'data-tool-image': 'tilemap-editor' },
        badge: { label: i18n.t('tools.available') },
        link: {
          label: learnMoreLabel,
          href: 'https://pixelroot32.com',
          icon: icon('arrowRight', 'w-3 h-3')
        },
        byline: i18n.t('tools.by'),
        accent: 'retro'
      })}
    </div>
  </div>

  <!-- Image Modal: same full-screen split as the sample viewer, so the copy
       never sits on top of the screenshot. -->
  <div id="tool-image-modal" class="fixed inset-0 z-[100] hidden bg-background/95" role="dialog" aria-modal="true" aria-labelledby="tool-image-modal-title">
    <button id="tool-image-modal-close" class="fixed top-4 right-4 z-[102] w-12 h-12 bg-surface border-2 border-border-ui hover:border-primary transition-all shadow-block flex items-center justify-center group">
      <svg class="w-6 h-6 text-text-muted group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
      </svg>
    </button>

    <div class="h-full w-full flex flex-col lg:flex-row">
      <div id="tool-image-stage" class="flex-1 min-h-0 flex items-center justify-center p-4 lg:p-10">
        <img id="tool-image-modal-img" src="" alt="" class="block h-full w-full object-contain" />
      </div>

      <aside class="shrink-0 w-full lg:w-[380px] xl:w-[440px] max-h-[45vh] lg:max-h-none overflow-y-auto bg-surface border-t-2 lg:border-t-0 lg:border-l-2 border-border-ui p-6 lg:p-8">
        <span id="tool-image-modal-badge" class="inline-flex items-center justify-center min-w-[74px] h-[22px] px-2 bg-secondary text-black text-[9px] font-mono font-bold mb-4">
          <span id="tool-image-modal-badge-text"></span>
        </span>
        <h3 id="tool-image-modal-title" class="text-xl font-bold leading-[1.2] mb-3"></h3>
        <p id="tool-image-modal-description" class="font-mono text-[12px] text-text-muted mb-6"></p>
        <div class="flex items-center gap-2 text-[10px] text-border-ui">
          <span class="font-mono">${i18n.t('tools.by')}</span>
          <span>•</span>
          <span id="tool-image-modal-link-text" class="font-mono"></span>
          <a id="tool-image-modal-link" href="#" target="_blank" class="font-mono text-[11px] text-retro transition-colors hover:text-text-high hidden"></a>
        </div>
      </aside>
    </div>
  </div>
</section>`;
}

/**
 * Initialize image modal functionality for Tools component
 */
export function initToolsImageModal(container: HTMLElement = document.body): void {
  // Search for modal and triggers within the provided container
  let modal = container.querySelector('#tool-image-modal') as HTMLElement;
  if (!modal) return;

  // Move modal to body if it's not already there for better positioning
  if (modal.parentElement !== document.body) {
    document.body.appendChild(modal);
  }
  
  const modalImg = modal.querySelector('#tool-image-modal-img') as HTMLImageElement;
  const modalTitle = modal.querySelector('#tool-image-modal-title');
  const modalDescription = modal.querySelector('#tool-image-modal-description');
  const modalLink = modal.querySelector('#tool-image-modal-link') as HTMLAnchorElement;
  const modalLinkText = modal.querySelector('#tool-image-modal-link-text');
  const modalBadge = modal.querySelector('#tool-image-modal-badge');
  const modalBadgeText = modal.querySelector('#tool-image-modal-badge-text');
  const closeBtn = modal.querySelector('#tool-image-modal-close');
  const imageContainers = container.querySelectorAll('[data-tool-image]');

  if (!modalImg || !closeBtn || !modalTitle || !modalDescription || !modalLink || !modalLinkText || !modalBadge || !modalBadgeText) return;

  // Tool data mapping
  const toolData: Record<string, { title: string; description: string; link: string; linkText?: string; badge: string; badgeColor: string }> = {
    'sprite-compiler': {
      title: i18n.t('tools.sprite_compiler.title'),
      description: i18n.t('tools.sprite_compiler.description'),
      link: 'https://github.com/PixelRoot32-Game-Engine/PixelRoot32-Sprite-Sheet-Compiler',
      linkText: i18n.t('tools.view'),
      badge: i18n.t('tools.available'),
      badgeColor: 'secondary'
    },
    'tilemap-editor': {
      title: i18n.t('tools.tilemap_editor.title'),
      description: i18n.t('tools.tilemap_editor.description'),
      link: 'https://pixelroot32.com',
      linkText: i18n.t('tools.learn_more'),
      badge: i18n.t('tools.available'),
      badgeColor: 'secondary'
    }
  };

  const openModal = (imageSrc: string, imageAlt: string, toolId: string): void => {
    const tool = toolData[toolId];
    if (!tool) return;

    // Set image
    modalImg.src = imageSrc;
    modalImg.alt = imageAlt;
    
    // Set grayscale based on tool status (retro badge color means coming soon)
    if (tool.badgeColor === 'retro') {
      modalImg.classList.add('grayscale-[0.3]');
    } else {
      modalImg.classList.remove('grayscale-[0.3]', 'grayscale');
    }

    // Set content
    modalTitle.textContent = tool.title;
    modalDescription.textContent = tool.description;
    
    // Set badge
    modalBadgeText.textContent = tool.badge;
    
    // Same finish as the card: the 74x22 secondary pill, the mono text scale and
    // the retro link the `09 Tools` board draws.
    modalBadge.className = 'inline-flex items-center justify-center min-w-[74px] h-[22px] px-2 text-black text-[9px] font-mono font-bold mb-4';
    modalBadgeText.className = '';
    modalTitle.className = 'text-xl font-bold leading-[1.2] mb-3';
    modalLink.className = 'inline-flex items-center gap-2 font-mono text-[11px] text-retro hover:text-text-high transition-colors';

    // Show link
    modalLink.classList.remove('hidden');
    modalLinkText.classList.add('hidden');
    modalLink.href = tool.link;
    modalLink.innerHTML = `
      <span>${stripArrow(tool.linkText || i18n.t('tools.view'))}</span>
      <span>${icon('arrowRight', 'w-3 h-3')}</span>
    `;

    if (tool.badgeColor === 'retro') {
      modalBadge.classList.add('bg-retro');
      modalTitle.classList.add('text-text-muted');
    } else {
      modalBadge.classList.add('bg-secondary');
    }

    // Show modal - ensure it's in body and has correct classes
    if (modal.parentElement !== document.body) {
      document.body.appendChild(modal);
    }
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (): void => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  // Add click handlers to image containers
  imageContainers.forEach((container) => {
    container.addEventListener('click', () => {
      const toolId = container.getAttribute('data-tool-image');
      const img = container.querySelector('img') as HTMLImageElement;
      if (img && toolId) {
        openModal(img.src, img.alt, toolId);
      }
    });
  });

  // Close modal handlers
  closeBtn.addEventListener('click', closeModal);
  const stage = modal.querySelector('#tool-image-stage') as HTMLElement | null;
  stage?.addEventListener('click', (e) => {
    if (e.target === stage) closeModal();
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}
