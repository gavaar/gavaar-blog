import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';

type InputType = 'text' | 'number' | 'textarea' | 'img' | 'datetime';

@Component({
  selector: 'gav-readit-input',
  templateUrl: './gav-readit-input.html',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
})
export class GavReaditInput<T = string | number | Date> {
  label = input('');
  isEditing = input(false);
  type = input<InputType>('text');
  prefix = input('');
  value = model.required<T>();

  protected displayValue = computed(() => {
    let value = this.value() as string;
    const prefix = this.prefix();
    const type = this.type();

    if (!value) return '';
    if (type === 'datetime') {
      const pipe = new DatePipe('en-US');
      return pipe.transform(value, 'dd-MMM-yyyy @ hh:mm');
    }

    if (prefix) value = prefix + value;
    return value;
  });

  protected onTextWrite(e: Event) {
    if (!(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) return;
    let { value } = e.target;
    if (this.type() === 'datetime') {
      value += ':00';
    }

    this.value.set(value as T);
  }
}
