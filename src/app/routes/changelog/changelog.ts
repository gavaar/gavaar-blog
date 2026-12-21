import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { Meta } from '@angular/platform-browser';

import { GavIcon, Icon } from '@lib/components';

import { ViewsTracker } from '@app/clients/views-tracker.service';
import { GavLoading } from '@app/components';
import { readFbCollection } from '@app/firebase';

import { Changelog as Log } from './changelog.types';

const FIRST_APP_VERSION = '0.0.1';

@Component({
  selector: 'gav-changelog',
  imports: [DatePipe, GavIcon, GavLoading],
  template: `
    <h1>Changelog</h1>
    @if (changelog()) {
      @for (release of changelog(); track release.id) {
        <div>
          <div class="changelog__version">
            <h2>
              <strong>{{ release.id }}</strong>
            </h2>
            <small>{{ release.date.seconds * 1000 | date: 'yyyy-MM-dd HH:mm' }}</small>
          </div>

          @if (release.changes) {
            <h5>Changes</h5>
            <ul>
              @for (change of release.changes; track change) {
                <li>{{ change }}.</li>
              }
            </ul>
          }

          @if (release.techChanges) {
            <details class="changelog__details">
              <summary class="changelog__details-summary">
                <gav-icon class="changelog__details-icon" [icon]="Icon.BackArrow" />
                <h5 class="changelog__details-title">Tech Changes</h5>
              </summary>

              <ul>
                @for (change of release.techChanges; track change) {
                  <li>
                    <small>{{ change }}.</small>
                  </li>
                }
              </ul>
            </details>
          }
        </div>

        <hr />
      }
    }

    @if (isLoading()) {
      <gav-loading />
    } @else if (!isFirstVersionLoaded()) {
      <button type="button" class="plain-button changelog__load-more" (click)="loadMore()">
        <gav-icon [icon]="Icon.Rewind" text="Load more..." />
      </button>
    }
  `,
  styleUrl: './changelog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Changelog implements OnInit {
  protected changelog = signal<Log[] | null>(null);
  protected Icon = Icon;
  protected isLoading = signal(false);
  protected isFirstVersionLoaded = computed<boolean>(
    () => this.latestVersionLoaded()?.id === FIRST_APP_VERSION,
  );
  private latestVersionLoaded = computed<Log | undefined>(() => this.changelog()?.at(-1));

  constructor() {
    const meta = inject(Meta);
    inject(ViewsTracker).increaseViews('pages', 'changelog').catch(console.error);
    meta.updateTag({ name: 'title', content: "Changelog - Gavaar's random writings" });
    meta.updateTag({
      name: 'description',
      content: "Gavaar's random writings changelog. Versions and changes.",
    });
  }

  ngOnInit(): void {
    this.loadMore().catch(console.error);
  }

  protected async loadMore(): Promise<void> {
    this.isLoading.set(true);
    const changelog = await readFbCollection<Log>('changelog', {
      orderBy: 'date',
      limit: 12,
      startAfter: this.latestVersionLoaded()?.date,
    });
    this.changelog.set((this.changelog() || []).concat(changelog));
    this.isLoading.set(false);
  }
}
