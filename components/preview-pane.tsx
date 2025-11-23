'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import { ScrollArea } from '@/components/ui/scroll-area';

interface PreviewPaneProps {
  content: string;
}

export function PreviewPane({ content }: PreviewPaneProps) {
  return (
    <div className="h-full w-full bg-background text-foreground p-8 overflow-hidden">
      <ScrollArea className="h-full no-scrollbar">
        <div className="max-w-[60ch] mx-auto prose prose-xl prose-headings:font-serif prose-p:font-sans prose-p:text-xl prose-headings:font-bold prose-invert">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </ScrollArea>
    </div>



  );
}

