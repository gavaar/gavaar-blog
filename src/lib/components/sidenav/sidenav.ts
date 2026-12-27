import { animate, style, transition, trigger } from '@angular/animations';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  ViewEncapsulation,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { GavIcon } from '../icon';
import { GavNavCategory } from './sidenav.models';

@Component({
  selector: 'gav-sidenav',
  imports: [RouterLink, RouterLinkActive, GavIcon],
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.scss',
  animations: [
    trigger('enterLeave', [
      transition(':enter', [
        style({ opacity: 0, height: 0 }),
        animate('100ms', style({ opacity: 1, height: '3rem' })),
      ]),
      transition(':leave', [animate('100ms', style({ opacity: 0, height: 0 }))]),
    ]),
  ],
  host: { '[class.open]': 'isOpen()' },
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GavSidenav {
  config = input.required<GavNavCategory[]>();
  isOpen = input<boolean>(true);
  itemTouched = output<void>();
}
