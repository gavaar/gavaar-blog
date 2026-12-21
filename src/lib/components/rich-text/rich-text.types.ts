export enum CompType {
  Base = 'base',
  Bold = 'bold',
  Blockquote = 'blockquote',
  Code = 'code',
  CodeBlock = 'codeBlock',
  Header = 'header',
  HorizontalRow = 'horizontalRow',
  Italic = 'italic',
  Image = 'image',
  Link = 'link',
  Paragraph = 'paragraph',
  Small = 'small',
  UnorderedList = 'unorderedList',
}

export type ParsedComponent = {
  id: string;
  content: string;
  type: CompType;
  input?: { url?: string; language?: string; size?: number };
};

export type ParsedMap = { [id: string]: ParsedComponent };
export type ParserFn = (text: string) => { idMap: ParsedMap; updatedText: string };
