import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivationEnd, Router, RouterLink } from '@angular/router';

import { filter, map, tap, throttleTime } from 'rxjs';

import { GavEgoHeader, GavIcon, Icon } from '@lib/components';

import { BgImgUrlPipe } from '@app/pipes/bg-img-url.pipe';
import { Memory, memory } from '@app/state';

@Component({
  imports: [GavEgoHeader, GavIcon, RouterLink, BgImgUrlPipe],
  selector: 'gav-header',
  template: `
    <gav-ego-header [profileImgUrl]="portrait() | bgImgUrl" [backgroundImgUrl]="bg() | bgImgUrl">
      <div class="gav-ego-header__left">
        <button
          type="button"
          class="plain-button gav-header__nav-button right"
          aria-label="Toggle navigation"
          [attr.aria-expanded]="navOpen()"
          (click)="toggleNav()"
        >
          <gav-icon [icon]="Icon.ThreeLines" />
        </button>
      </div>

      <div class="gav-ego-header__right">
        @if (parentUrl().parentLink !== '~') {
          <a
            class="gav-header__nav-button left"
            aria-label="Back"
            [routerLink]="parentUrl().parentLink"
          >
            <gav-icon [icon]="Icon.BackArrow" />
          </a>
        }
      </div>
    </gav-ego-header>
  `,
  styleUrl: 'gav-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GavHeader {
  private readonly router = inject(Router);
  protected Icon = Icon;

  protected parentUrl = signal({ currentRoute: '', parentLink: '~' });
  protected navOpen = computed(() => {
    const memConfig = memory.watch(Memory.Config)();
    return memConfig.sidenavOpen;
  });
  protected bg = computed(() => this.routerData()?.bg || 'default_bg.jpg');
  protected portrait = computed(() => this.routerData()?.portrait || 'loading/rolling.gif');

  private readonly routerData = toSignal(
    this.router.events.pipe(
      filter((r) => r instanceof ActivationEnd),
      throttleTime(50),
      map(({ snapshot }) => snapshot.data as { bg?: string; portrait?: string }),
      tap(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        const routes = this.router.url.split('/');
        const currentRoute = routes?.at(-1) || '';

        this.parentUrl.set({
          currentRoute,
          parentLink: currentRoute === '' ? '~' : (routes.at(-2) ?? '~'),
        });
      }),
    ),
  );

  protected toggleNav(): void {
    memory.patch(Memory.Config, { sidenavOpen: !this.navOpen() });
  }
}
