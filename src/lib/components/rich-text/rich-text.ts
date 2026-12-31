import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';

import {
  GavRichTextHeader,
  GavRichTextImg,
  GavRichTextLink,
  GavRichTextPre,
  GavRichTextUL,
} from './comp';
import { Parser } from './parser/parser.service';
import { CompType } from './rich-text.types';

@Component({
  selector: 'gav-rich-text',
  templateUrl: 'rich-text.html',
  styleUrl: 'rich-text.scss',
  imports: [GavRichTextHeader, GavRichTextImg, GavRichTextLink, GavRichTextPre, GavRichTextUL],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class GavRichText {
  private readonly parser = inject(Parser);

  content = input.required<string>();
  isRoot = input(true);

  protected parsedText = computed(() =>
    this.parser.parse(this.content(), { isRoot: this.isRoot() }),
  );
  protected CompType = CompType;
}
