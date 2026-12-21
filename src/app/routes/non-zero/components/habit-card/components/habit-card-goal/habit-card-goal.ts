import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

import { GavIcon } from '@lib/components';

@Component({
  selector: 'gav-habit-card-goal',
  imports: [GavIcon],
  templateUrl: './habit-card-goal.html',
  styleUrl: './habit-card-goal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HabitCardGoal implements FormValueControl<boolean> {
  value = model<boolean>(false);
  goal = input<string>();
  isOpen = input.required<boolean>();
}
