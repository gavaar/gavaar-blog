import { ChangeDetectionStrategy, Component, output } from '@angular/core';

import { GavIcon } from '@lib/components';

@Component({
  imports: [GavIcon],
  selector: 'gav-habit-card-actions',
  templateUrl: './habit-card-actions.html',
  styleUrl: './habit-card-actions.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HabitCardActions {
  resetRequested = output();
  editRequested = output();
  deleteRequested = output();
  saveRequested = output();
}
