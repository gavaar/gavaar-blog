import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { GavIcon, GavInput, Icon } from '@lib/components';

import { HabitClient } from '../../clients/habit.client';
import { Habit } from '../../entities';

const required = Validators.required.bind(Validators);

@Component({
  selector: 'gav-habit-edit-card',
  templateUrl: './habit-edit-card.html',
  styleUrl: './habit-edit-card.scss',
  imports: [ReactiveFormsModule, GavIcon, GavInput],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HabitEditCard {
  private readonly habitClient = inject(HabitClient);

  readonly habitId = input<string | undefined>();
  readonly closed = output();
  protected allIcons = Object.values(Icon).map((value) => ({ key: value, value }));

  private habit = computed(() => this.habitClient.habits.get(this.habitId()));
  protected isSaving = signal(false);
  protected habitForm = computed(() => {
    const habitId = this.habitId();
    const habit = this.habit();

    return new FormGroup({
      id: new FormControl({ value: habitId ?? '', disabled: habitId != null }, required),
      title: new FormControl(habit?.title, required),
      icon: new FormControl(habit?.icon, required),
      description: new FormControl(habit?.description),
    });
  });

  protected async patchHabit(): Promise<void> {
    const habitForm = this.habitForm();

    if (habitForm.invalid) {
      return alert('Invalid habit');
    }

    const updatedHabit = {
      streak: 0,
      latestTasks: {},
      ...(this.habit() || {}),
      ...habitForm.getRawValue(),
    } as Habit;

    await this.habitClient.saveHabit(updatedHabit);
    this.habitForm().reset();
    this.isSaving.set(false);
    this.closed.emit();
  }
}
