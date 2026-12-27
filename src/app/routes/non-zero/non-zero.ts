import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { concatMap, fromEvent } from 'rxjs';

import { GavLoading } from '@app/components';

import { HabitClient } from './clients';
import { DayTracker, HabitCard, HabitEditCard } from './components';
import { GavRequireAuth } from './directives';
import { HabitUtils } from './entities';
import { SelectedDayState } from './state/selected-day.state';

@Component({
  selector: 'gav-non-zero',
  templateUrl: './non-zero.html',
  styleUrl: './non-zero.scss',
  imports: [HabitCard, DayTracker, HabitEditCard, GavLoading, GavRequireAuth],
  providers: [SelectedDayState],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NonZero implements OnInit {
  private habitClient = inject(HabitClient);
  private selectedDayState = inject(SelectedDayState);
  protected isLoading = computed(() => !this.habitClient.initialized());
  protected habits = this.habitClient.habits.list;
  protected editing: { [habitId: string]: boolean } = {};

  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    fromEvent(document, 'visibilitychange')
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        concatMap(() => this.refreshHabits()),
      )
      .subscribe();
  }

  private async refreshHabits(): Promise<void> {
    if (this.selectedDayState.today !== HabitUtils.today()) {
      await this.habitClient.forceReinitialization();
      this.selectedDayState.today = HabitUtils.today();
    }
  }
}
