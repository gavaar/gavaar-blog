import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  inject,
  input,
  output,
  signal,
  TemplateRef,
  ViewEncapsulation,
} from '@angular/core';

import { GavIcon } from '@lib/components';

@Component({
  selector: 'gav-input-select',
  templateUrl: './select.html',
  styleUrl: './select.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [GavIcon, NgTemplateOutlet],
})
export class GavInputSelect {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  label = input.required<string>();
  value = input.required<string | null>();
  options = input<{ key: string; value: string }[]>([]);
  template = input<TemplateRef<{ $implicit: string }>>();
  optionSelected = output<string>();

  protected isOpen = signal(false);

  @HostListener('document:pointerdown', ['$event'])
  protected onOutsideClick(e: Event) {
    if (this.isOpen() && e.target instanceof Node && !this.host.nativeElement.contains(e.target)) {
      e.preventDefault();
      this.isOpen.set(false);
    }
  }

  protected onSelectOption(key: string) {
    this.isOpen.set(false);
    this.optionSelected.emit(key);
  }
}
