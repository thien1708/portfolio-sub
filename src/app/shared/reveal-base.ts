import { Directive, ElementRef, HostBinding, Input, OnDestroy, OnInit } from '@angular/core';

/**
 * Base class for section components that should fade + slide into view the
 * first time they scroll into the viewport.
 *
 * Angular only allows an `animations` array on `@Component`, not on a plain
 * `@Directive`, so the trigger itself is declared separately on each
 * concrete section component. This base class only needs the empty
 * `@Directive()` decorator so Angular can resolve DI for the inherited
 * constructor (a supported Angular "abstract base class" pattern) — the
 * `@HostBinding`/`@Input` below are then inherited by every subclass.
 */
@Directive()
export abstract class RevealBase implements OnInit, OnDestroy {
  @Input() revealDelay = 0;

  @HostBinding('@reveal') state: 'hidden' | 'visible' = 'hidden';

  private observer?: IntersectionObserver;

  constructor(private hostEl: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            window.setTimeout(() => {
              this.state = 'visible';
            }, this.revealDelay);
            this.observer?.unobserve(this.hostEl.nativeElement);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    this.observer.observe(this.hostEl.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
