import {
  trigger,
  state,
  style,
  transition,
  animate,
  query,
  stagger,
} from '@angular/animations';

/**
 * Scroll-reveal trigger: an element starts hidden/offset and eases into
 * place once the RevealBase host component marks it as visible (IntersectionObserver).
 */
export const revealAnimation = trigger('reveal', [
  state(
    'hidden',
    style({
      opacity: 0,
      transform: 'translateY(28px)',
    })
  ),
  state(
    'visible',
    style({
      opacity: 1,
      transform: 'translateY(0)',
    })
  ),
  transition('hidden => visible', [
    animate('700ms cubic-bezier(0.16, 1, 0.3, 1)'),
  ]),
]);

/**
 * Orchestrated hero page-load sequence: title, subtitle, tags and actions
 * stagger in one after another instead of animating all at once.
 */
export const heroSequence = trigger('heroSequence', [
  transition(':enter', [
    query(
      '.reveal-item',
      [
        style({ opacity: 0, transform: 'translateY(22px)' }),
        stagger(120, [
          animate(
            '760ms cubic-bezier(0.16, 1, 0.3, 1)',
            style({ opacity: 1, transform: 'translateY(0)' })
          ),
        ]),
      ],
      { optional: true }
    ),
  ]),
]);
