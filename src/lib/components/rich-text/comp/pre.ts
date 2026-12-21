import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  ViewEncapsulation,
} from '@angular/core';

import PrismJs from 'prismjs';

import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-markup';

@Component({
  selector: 'gav-rich-text-pre',
  template: `<pre [innerHtml]="parsedCodeBlock()"></pre>`,
  styles: [
    `
      gav-rich-text-pre {
        display: contents;
      }

      .token.operator {
        background: unset;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class GavRichTextPre {
  content = input.required<string>();
  language = input<string>('markup');

  protected parsedCodeBlock = computed<string>(() => {
    const content = this.content();
    const language = this.language();

    return PrismJs.highlight(content, PrismJs.languages[language], language);
  });
}
