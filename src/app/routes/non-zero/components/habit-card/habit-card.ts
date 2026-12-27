import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';

import { Timestamp } from 'firebase/firestore/lite';

import { GavInput } from '@lib/components';

import { HabitClient, TaskClient } from '../../clients';
import { Habit, Task } from '../../entities';
import { SelectedDayState } from '../../state/selected-day.state';
import {
  HabitCardActions,
  HabitCardGoal,
  HabitCardHeader,
  HabitCardHistory,
  HabitCardInput,
} from './components';

interface CardValues {
  effort: number | '';
  context: string;
  goal: boolean;
}

@Component({
  selector: 'gav-habit-card',
  imports: [
    FormField,
    GavInput,
    HabitCardHeader,
    HabitCardGoal,
    HabitCardHistory,
    HabitCardInput,
    HabitCardActions,
  ],
  templateUrl: './habit-card.html',
  styleUrl: './habit-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HabitCard {
  private selectedDayState = inject(SelectedDayState);
  private taskClient = inject(TaskClient);
  private habitClient = inject(HabitClient);

  readonly habit = input.required<Habit>();
  readonly editRequested = output();

  protected readonly isOpen = signal(false);
  protected readonly isDisabled = signal(false);

  protected selectedTask = computed<Pick<Task, 'message' | 'effort'> | undefined>(() => {
    const habit = this.habit();
    const selectedDay = this.selectedDayState.selectedTimestamp();
    return habit.latestTasks[selectedDay];
  });
  protected readonly hasEffort = computed(() => this.selectedTask()?.effort != null);
  protected cardValues = linkedSignal<CardValues>(() => {
    const latestTasks = this.habit().latestTasks || {};
    const selectedDay = this.selectedDayState.selectedTimestamp();
    const effort = latestTasks[selectedDay]?.effort ?? '';
    const context = latestTasks[selectedDay]?.message ?? '';

    return { effort, context, goal: false };
  });
  protected cardValuesForm = form(this.cardValues, (schema) => {
    required(schema.effort);
  });

  constructor() {
    effect(() => {
      if (this.selectedTask()?.effort == null) this.isOpen.set(true);
    });
  }

  protected toggleMinimize(): void {
    if (this.hasEffort()) {
      this.isOpen.update((open) => !open);
    }
  }

  protected resetForm(): void {
    const { latestTasks } = this.habit();
    const selectedDay = this.selectedDayState.selectedTimestamp();
    const effort = latestTasks[selectedDay]?.effort || '';
    const context = latestTasks[selectedDay]?.message || '';
    this.cardValues.set({ effort, context, goal: false });
  }

  protected async patchHabit(): Promise<void> {
    if (this.cardValuesForm().invalid()) return;
    const { context, effort, goal } = this.cardValues();
    if (effort === '') return;
    this.isDisabled.set(true);
    const task = {
      message: context,
      effort,
      date: Timestamp.fromDate(this.selectedDayState.selectedDate()),
    };

    await this.taskClient.saveTask(this.habit().id, task, { completeGoal: goal });
    this.isDisabled.set(false);
    this.isOpen.set(false);
  }

  protected deleteHabit(): void {
    const habitId = this.habit().id;
    if (confirm(`You are about to delete habit [${habitId}].\nAre you sure?`)) {
      this.habitClient.deleteHabit(habitId).catch(console.error);
    }
  }
}
