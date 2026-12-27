import { ChangeDetectionStrategy, Component, model } from '@angular/core';
import { form, FormField, FormValueControl } from '@angular/forms/signals';

import { GavInput } from '@lib/components';

@Component({
  selector: 'gav-habit-card-input',
  templateUrl: './habit-card-input.html',
  styleUrl: './habit-card-input.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [GavInput, FormField],
})
export class HabitCardInput implements FormValueControl<string> {
  value = model<string>('');
  protected contextForm = form(this.value);
}
