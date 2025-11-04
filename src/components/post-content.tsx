'use client';

import { useEffect, useRef } from 'react';
import hljs from 'highlight.js';
import 'highlight.js/styles/github-dark.css';

type PostContentProps = {
    content: string;
};

export function PostContent({ content }: PostContentProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      const blocks = contentRef.current.querySelectorAll('pre code');
      blocks.forEach((block) => {
        hljs.highlightElement(block as HTMLElement);
      });
    }
  }, [content]);

  return (
    <div
      ref={contentRef}
      className="space-y-6 text-lg text-foreground/90 max-w-none [&_p]:leading-relaxed [&_h2]:text-3xl [&_h2]:font-headline [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-2xl [&_h3]:font-headline [&_h3]:font-bold [&_h3]:mt-8 [&_h3]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_a]:text-primary [&_a]:underline hover:[&_a]:text-primary/80 [&_pre]:bg-[#0d1117] [&_pre]:p-4 [&_pre]:rounded-md"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
