import { i18n, type Language } from '../i18n';

/**
 * Language Switcher Component
 * Returns the container for the language switcher
 */
export function LanguageSwitcher(): string {
  return `<div id="language-switcher-container" class="ml-4" data-language-switcher></div>`;
}

function mountSwitcher(switcherContainer: Element): void {
  const currentLang = i18n.getLanguage();
  // Two 36×30 cells, 1px #888888 border, radius 0 (`DS / 09`, Engine `01 Nav`):
  // active = retro fill + black label, idle = L1 surface + 888 label, 10px mono.
  const cellClass = 'inline-flex h-[30px] w-9 items-center justify-center border border-border-ui text-[10px] font-mono font-bold uppercase transition-colors';
  const cellTone = (active: boolean) => active ? 'bg-retro text-black' : 'bg-surface text-border-ui hover:text-text-high';
  switcherContainer.innerHTML = `
    <div class="flex items-center gap-1">
      <button 
        type="button"
        data-lang="en" 
        class="${cellClass} ${cellTone(currentLang === 'en')}"
      >
        EN
      </button>
      <button 
        type="button"
        data-lang="es" 
        class="${cellClass} ${cellTone(currentLang === 'es')}"
      >
        ES
      </button>
    </div>
  `;

  switcherContainer.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang') as Language;
      i18n.setLanguage(lang);
      window.dispatchEvent(new CustomEvent('languageChanged'));
    });
  });
}

/**
 * Initialize language switcher in all mount points (desktop header + mobile drawer).
 */
export function initLanguageSwitcher(container: HTMLElement = document.body): void {
  const switcherContainers = container.querySelectorAll(
    '[data-language-switcher], #language-switcher-container, #language-switcher-container-mobile'
  );
  if (switcherContainers.length === 0) return;

  const seen = new Set<Element>();
  switcherContainers.forEach((el) => {
    if (seen.has(el)) return;
    seen.add(el);
    mountSwitcher(el);
  });
}
