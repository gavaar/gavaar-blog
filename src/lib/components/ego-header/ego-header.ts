import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { Router } from '@angular/router';

import { fromEvent, map } from 'rxjs';

import { GavHoldClick } from '../../directives';

const DHV_UNIT = (window.visualViewport?.height || 100) / 100;
const MAX_HEADER_SIZE = 23; // 20 header shrinkable + 3 margin-bottom size. Check css for these values.

@Component({
  imports: [GavHoldClick],
  selector: 'gav-ego-header',
  templateUrl: './ego-header.html',
  styleUrl: './ego-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { '[style.--gav-ego-header__bg-url]': `'url(' + backgroundImgUrl() + ')'` },
})
export class GavEgoHeader {
  private readonly router = inject(Router);

  backgroundImgUrl = input.required<string>();
  profileImgUrl = input.required<string>();

  constructor() {
    document.body.style.setProperty('--gav-ego-header__animation-range', '0');
    fromEvent(window, 'scroll')
      .pipe(map(() => document.scrollingElement?.scrollTop ?? window.scrollY))
      .subscribe((scrollTop: number) => {
        const scrolledTopDhv = scrollTop / DHV_UNIT;
        const ratioOfHeaderScrolled = scrolledTopDhv / MAX_HEADER_SIZE;
        const scrollAnimationProgress = Math.min(ratioOfHeaderScrolled, 1);

        // all header animations will come from this value
        document.body.style.setProperty(
          '--gav-ego-header__animation-range',
          `${scrollAnimationProgress}`,
        );
      });
  }

  protected onPortraitClick = (): void => {
    this.router.navigateByUrl('/').catch(console.error);
  };

  protected onPortraitHold = (): void => {
    window.open(this.profileImgUrl(), '_blank');
  };
}
