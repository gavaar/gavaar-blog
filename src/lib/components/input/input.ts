import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { ControlValueAccessor, NgControl, ReactiveFormsModule } from '@angular/forms';

import { GavInputSelect } from './components';
import { GavInputType, InputConfig } from './input.types';

type InputValue = string | number | null;

@Component({
  selector: 'gav-input',
  imports: [GavInputSelect, ReactiveFormsModule],
  templateUrl: './input.html',
  styleUrl: './input.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(click)': '$event.stopPropagation()',
  },
})
export class GavInput implements ControlValueAccessor {
  type = input<`${GavInputType}`>(GavInputType.Text);
  options = input<InputConfig>({});

  protected disabled = false;
  protected GavInputType = GavInputType;
  protected inputValue = signal<InputValue>(null);

  constructor() {
    const ngControl = inject(NgControl, { optional: true, self: true });
    if (ngControl) {
      ngControl.valueAccessor = this;
    }
  }

  protected onInputChange(e: Event) {
    if (!(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) return;
    e.preventDefault();

    switch (this.type()) {
      case 'number':
      case 'slider':
        this.onValueChange(+e.target.value);
        break;
      default:
        this.onValueChange(e.target.value);
        break;
    }
  }

  protected onValueChange(value: InputValue) {
    this.inputValue.set(value);
    this.onChange(value);
  }

  // ControlValueAccessor
  protected onChange: (value: InputValue) => void = () => undefined;
  protected onTouch: () => void = () => undefined;

  writeValue(value: InputValue) {
    this.inputValue.set(value);
  }
  registerOnChange(fn: (value: InputValue) => void) {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void) {
    this.onTouch = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
