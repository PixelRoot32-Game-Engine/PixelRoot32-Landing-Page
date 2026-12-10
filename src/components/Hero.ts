/**
 * Hero Component
 * Main hero section with tagline, value proposition, and primary CTAs
 */
import { i18n } from '../i18n';
import { Button, Card, Chip } from 'pixelroot32-components-landing-page';

export function Hero(): string {
  return `<main class="pt-32 pb-16 lg:pt-[208px] lg:pb-[168px] relative overflow-hidden">
  <!-- Background Decor -->
  <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10">
    <div class="absolute inset-0 bg-grid-pattern"></div>
  </div>

  <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16 text-center">
    <!-- Version tag: the shared chip, with the live dot and the hero-version hook on its label. -->
    ${Chip({
      label: i18n.t('hero.version'),
      tone: 'version',
      dot: true,
      labelId: 'hero-version',
      className: 'uppercase mb-7'
    })}
    
    <h1 class="font-display font-bold text-5xl lg:text-[76px] mb-[22px] leading-[1.08]">
      ${i18n.t('hero.title').replace(/\.\s+/g, '.<br>')}
    </h1>
    
    <p class="max-w-2xl mx-auto text-lg text-text-muted mb-7 leading-[1.6]">
      ${i18n.t('hero.subtitle')}
    </p>

    <div class="flex flex-col sm:flex-row items-center justify-center gap-5">
      ${Button({
        label: i18n.t('hero.cta.start'),
        variant: 'primary',
        className: 'w-full sm:w-[240px] h-[60px] text-[14px]!',
        href: 'https://docs.pixelroot32.org',
        target: '_blank'
      })}
      ${Button({
        label: i18n.t('hero.cta.view'),
        variant: 'outline',
        className: 'w-full sm:w-[216px] h-[60px] text-[14px]!',
        href: 'https://github.com/PixelRoot32-Game-Engine/PixelRoot32-Game-Engine',
        target: '_blank'
      })}
    </div>

    <!-- Feature Teaser -->
    <div class="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
      ${Card({
        title: i18n.t('hero.feature1.title'),
        description: i18n.t('hero.feature1.description'),
        variant: 'primary',
        className: 'md:h-[200px]'
      })}
      ${Card({
        title: i18n.t('hero.feature2.title'),
        description: i18n.t('hero.feature2.description'),
        variant: 'secondary',
        className: 'md:h-[200px]'
      })}
      ${Card({
        title: i18n.t('hero.feature3.title'),
        description: i18n.t('hero.feature3.description'),
        variant: 'retro',
        className: 'md:h-[200px]'
      })}
    </div>
  </div>
</main>`;
}
