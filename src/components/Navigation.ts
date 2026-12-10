import { i18n } from '../i18n';
import { Navigation as SharedNavigation, initNavigation as initSharedNavigation } from 'pixelroot32-components-landing-page';

export function Navigation(): string {
  return SharedNavigation({
    logoUrl: '/logo.png',
    logoAlt: 'PixelRoot32 Logo',
    logoVariant: 'engine',
    chrome: 'landing',
    title: '',
    subtitle: '',
    links: [
      // Grouped the way Godot's site groups its own sections: the engine's story
      // sits under one trigger, the platform story under another, and the bar
      // keeps room for the CTA instead of listing seven anchors flat.
      { label: i18n.t('nav.features'), href: '#features', group: 'engine' },
      // The benchmark sits right after Features on the page, so it lists next to it.
      { label: i18n.t('nav.benchmark'), href: '#render-benchmark', group: 'engine' },
      { label: i18n.t('nav.code'), href: '#code', group: 'engine' },
      { label: i18n.t('nav.showcase'), href: '#showcase', group: 'engine' },
      { label: i18n.t('nav.platforms'), href: '#platforms', group: 'platforms' },
      { label: i18n.t('nav.modular'), href: '#modular', group: 'platforms' },
      { label: i18n.t('nav.samples'), href: '#built-with' },
      { label: i18n.t('nav.tools'), href: '#tools' },
      { label: i18n.t('nav.documentation'), href: 'https://docs.pixelroot32.org' },
      { label: i18n.t('nav.github'), href: 'https://github.com/PixelRoot32-Game-Engine/PixelRoot32-Game-Engine', variant: 'outline' }
    ],
    groupLabels: {
      engine: i18n.t('nav.group.engine'),
      platforms: i18n.t('nav.group.platforms')
    },
    i18n: i18n
  });
}

export const initNavigation = initSharedNavigation;
