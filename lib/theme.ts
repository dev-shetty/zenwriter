import { createTheme } from '@uiw/codemirror-themes';
import { tags as t } from '@lezer/highlight';

export const synthwave84 = createTheme({
  theme: 'dark',
  settings: {
    background: '#262335',
    backgroundImage: '',
    foreground: '#ffffff',
    caret: '#fede5d',
    selection: '#ffffff36',
    selectionMatch: '#ffffff36',
    lineHighlight: '#2a2139',
    gutterBackground: '#262335',
    gutterForeground: '#848bbd',
  },
  styles: [
    { tag: t.comment, color: '#848bbd', fontStyle: 'italic' },
    { tag: t.variableName, color: '#ff7edb' },
    { tag: [t.string, t.special(t.brace)], color: '#ff8b39' },
    { tag: t.number, color: '#fede5d' },
    { tag: t.bool, color: '#fede5d' },
    { tag: t.null, color: '#fede5d' },
    { tag: t.keyword, color: '#fede5d' },
    { tag: t.operator, color: '#fede5d' },
    { tag: t.className, color: '#36f9f6' },
    { tag: t.definition(t.typeName), color: '#36f9f6' },
    { tag: t.typeName, color: '#36f9f6' },
    { tag: t.angleBracket, color: '#36f9f6' },
    { tag: t.tagName, color: '#36f9f6' },
    { tag: t.attributeName, color: '#ff7edb' },
    { tag: t.heading, color: '#36f9f6', fontWeight: 'bold' },
    { tag: t.quote, color: '#848bbd', fontStyle: 'italic' },
    { tag: t.link, color: '#fede5d', textDecoration: 'underline' },
    { tag: t.url, color: '#fede5d' },
  ],
});
