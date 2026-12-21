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
import { CompType, ParsedComponent } from './rich-text.types';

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

  protected parsedText = computed<ParsedComponent[]>(() => {
    const parser = this.parser.initText(this.content());

    // block elements
    parser.codeBlock();
    parser.blockquote();
    parser.header();
    parser.ul();
    parser.horizontalRow();
    parser.image();
    if (this.isRoot()) {
      parser.paragraph();
    }

    // inline elements
    parser.link();
    parser.bold();
    parser.italic();
    parser.code();
    parser.small();

    return parser.result();
  });
  protected CompType = CompType;
}
