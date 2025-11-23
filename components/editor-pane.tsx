'use client';

import React from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { markdown, markdownLanguage } from '@codemirror/lang-markdown';
import { languages } from '@codemirror/language-data';
import { tokyoNight } from '@uiw/codemirror-theme-tokyo-night';
import { EditorView } from '@codemirror/view';

interface EditorPaneProps {
  content: string;
  onChange: (value: string) => void;
}

const customTheme = EditorView.theme({
  "&": {
    color: "#ffffff !important",
    backgroundColor: "#1a1b26",
    height: "100%"
  },
  ".cm-scroller": {
    fontFamily: "var(--font-geist-mono) !important",
    overflow: "auto !important",
    scrollbarWidth: "none", /* Firefox */
    "-ms-overflow-style": "none" /* IE and Edge */
  },
  ".cm-scroller::-webkit-scrollbar": {
    display: "none" /* Chrome, Safari and Opera */
  },
  ".cm-content": {
    caretColor: "#c0caf5",
    maxWidth: "60ch",
    margin: "0 auto",
    padding: "2rem 0"
  },
  "&.cm-focused .cm-cursor": {
    borderLeftColor: "#c0caf5"
  },
  ".cm-line": {
    color: "#e0eafc !important"
  }
});

export function EditorPane({ content, onChange }: EditorPaneProps) {
  return (
    <div className="h-full w-full bg-background overflow-hidden">
      <CodeMirror
        value={content}
        height="100%"
        theme={[tokyoNight, customTheme]}
        extensions={[
          markdown({ base: markdownLanguage, codeLanguages: languages }),
          EditorView.lineWrapping,
        ]}
        onChange={onChange}
        className="h-full text-xl font-mono"
        basicSetup={{
          lineNumbers: false,
          foldGutter: false,
          highlightActiveLine: false,
        }}
      />
    </div>

  );
}


