import { computed, inject, Injectable } from '@angular/core';

import { GavListCache } from '@lib/helpers';

import { AuthClient } from '@app/clients/auth.client';

import { Task } from '../../entities';
import { HabitClient } from '../habit.client';
import { SaveTaskOptions, TaskUpdater } from './task-updater';

@Injectable({ providedIn: 'root' })
export class TaskClient {
  private authClient = inject(AuthClient);
  private userId = computed(() => this.authClient.user()?.uid || '');
  private habitClient = inject(HabitClient);

  tasks = new GavListCache<Task>();

  async saveTask(habitId: string, task: Task, options: SaveTaskOptions = {}): Promise<void> {
    const habit = this.habitClient.habits.get(habitId);
    if (!habit) throw Error(`Habit ${habitId} does not exist`);

    const pendingSave = new TaskUpdater(habit, task, this.userId()).save(options);

    try {
      const { habit: updatedHabit, taskDate } = await pendingSave;
      this.habitClient.habits.put(updatedHabit);
      this.tasks.put({ id: `${updatedHabit.id}_${taskDate}`, ...task });
    } catch {
      console.error('Something went wrong when patching task for habit ', habitId);
    }
  }
}
