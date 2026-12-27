import { computed, effect, inject, Injectable, signal } from '@angular/core';

import { sum, Timestamp } from 'firebase/firestore/lite';

import { GavListCache } from '@lib/helpers';

import { AuthClient } from '@app/clients/auth.client';
import { deleteFbDocument, readFbCollection, updateFbDocument } from '@app/firebase';

import { Habit, HabitUtils } from '../entities';

@Injectable({ providedIn: 'root' })
export class HabitClient {
  private authClient = inject(AuthClient);
  private userId = computed(() => this.authClient.user()?.uid || '');
  habits = new GavListCache<Habit>();
  initialized = signal(false);

  private _init = effect(() => {
    const userId = this.userId();
    if (!userId) return;

    this.initialize().catch(console.error);
  });

  async forceReinitialization(): Promise<void> {
    this.initialized.set(false);
    await this.initialize();
  }

  async saveHabit(habit: Habit): Promise<void> {
    const { id, ...partialHabit } = habit;

    await updateFbDocument(`non-zero/${this.userId()}/habit/${id}`, partialHabit);
    this.habits.put(habit);
  }

  async deleteHabit(habitId: string): Promise<void> {
    await deleteFbDocument(`non-zero/${this.userId()}/habit/${habitId}`);

    this.habits.delete(habitId);
  }

  async submitNewGoal(habitId: string, goalTitle: string): Promise<void> {
    const today = HabitUtils.today();
    const currentGoal = {
      started: today,
      title: goalTitle,
    };

    await updateFbDocument(`non-zero/${this.userId()}/habit/${habitId}`, { currentGoal });
    this.habits.put({ id: habitId, currentGoal });
  }

  async getHabitData(): Promise<{ [id: string]: Habit }> {
    const habitMap = await readFbCollection<Habit>(`non-zero/${this.userId()}/habit`, {
      asMap: true,
    });
    await Promise.all(
      Object.entries(habitMap).map(async ([habitId, habit]) => {
        const goalStart = habit.currentGoal?.started;
        if (goalStart == null) return;
        const goalStartDate = HabitUtils.nonZeroToDate(goalStart);

        const sumQueryParams = {
          where: ['effort', '>', 0],
          orderBy: ['date', 'asc'],
          startAfter: Timestamp.fromDate(goalStartDate),
          aggregate: { effort: sum('effort') },
        };

        const { effort } = await readFbCollection(
          `non-zero/${this.userId()}/habit/${habitId}/task`,
          sumQueryParams,
        );
        habit.effort = effort;
      }),
    );

    return habitMap;
  }

  private async initialize(): Promise<void> {
    const habitData = await this.getHabitData();
    this.habits.listMap.set(habitData);
    const today = HabitUtils.today();
    this.habits.setSort((habitA) => (habitA.latestTasks[today] != null ? 1 : 0));

    this.initialized.set(true);
  }
}
