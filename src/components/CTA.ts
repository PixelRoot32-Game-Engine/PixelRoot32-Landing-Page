/**
 * CTA Component
 * Final call-to-action section before footer
 */
import { i18n } from '../i18n';
import { Button } from 'pixelroot32-components-landing-page';

export function CTA(): string {
  return `<section class="pt-24 pb-15 bg-primary">
  <div class="max-w-4xl mx-auto px-4 text-center">
    <h2 class="font-display font-bold text-4xl lg:text-6xl leading-[1.1] mb-18 tracking-tight text-white">${i18n.t('cta.title')}</h2>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-5">
      ${Button({
        label: i18n.t('cta.cta1'),
        variant: 'light',
        className: 'w-full sm:w-[260px] h-15 text-[14px]! shadow-none!',
        href: 'https://docs.pixelroot32.org',
        target: '_blank'
      })}
      ${Button({
        label: i18n.t('cta.cta2'),
        variant: 'outline',
        className: 'w-full sm:w-[240px] h-15 text-[14px]! bg-transparent! border-white! shadow-none!',
        href: 'https://github.com/PixelRoot32-Game-Engine/PixelRoot32-Demo-Projects',
        target: '_blank'
      })}
    </div>
  </div>
</section>`;
}
