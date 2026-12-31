import { Injectable } from '@angular/core';

import { ParsedComponent, ParsedMap } from '../rich-text.types';
import { base } from './base';
import { blockquote, codeBlock, header, horizontalRow, image, paragraph, ul } from './block';
import { bold, code, italic, link, small } from './inline';

const PARSER_REGEX = /<gav:id="(.+?\|type:.+?)"\/>\n?/g;

const BLOCK_RULES = [codeBlock, blockquote, header, ul, horizontalRow, image];
const INLINE_RULES = [link, bold, italic, code, small];
const ROOT_RULES = [...BLOCK_RULES, paragraph, ...INLINE_RULES];
const NESTED_RULES = [...BLOCK_RULES, ...INLINE_RULES];

@Injectable({ providedIn: 'root' })
export class Parser {
  // Nested content can reference placeholders created while parsing its parent.
  private readonly idMap: ParsedMap = {};

  parse(text: string, { isRoot }: { isRoot: boolean }): ParsedComponent[] {
    const rules = isRoot ? ROOT_RULES : NESTED_RULES;
    for (const rule of rules) {
      const { idMap, updatedText } = rule(text);
      Object.assign(this.idMap, idMap);
      text = updatedText;
    }

    return text.split(PARSER_REGEX).map((content) => {
      const [id] = content.split('|type:');
      return this.idMap[id] ?? base(id);
    });
  }
}
