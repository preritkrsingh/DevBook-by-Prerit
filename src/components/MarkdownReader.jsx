import { useState, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeRaw from 'rehype-raw';
import rehypeKatex from 'rehype-katex';
import hljs from 'highlight.js/lib/core';
import java from 'highlight.js/lib/languages/java';
import c from 'highlight.js/lib/languages/c';
import bash from 'highlight.js/lib/languages/bash';
import json from 'highlight.js/lib/languages/json';
import xml from 'highlight.js/lib/languages/xml';
import { Check, Copy } from 'lucide-react';

hljs.registerLanguage('java', java);
hljs.registerLanguage('c', c);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('sh', bash);
hljs.registerLanguage('json', json);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('html', xml);

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function getTextFromChildren(children) {
  if (typeof children === 'string') return children;
  if (Array.isArray(children)) return children.map(getTextFromChildren).join('');
  if (children && typeof children === 'object' && children.props) {
    return getTextFromChildren(children.props.children);
  }
  return '';
}

function CodeBlock({ className, children }) {
  const [copied, setCopied] = useState(false);
  const rawCode = String(children).replace(/\n$/, '');
  const langMatch = /language-(\w+)/.exec(className || '');
  const lang = langMatch ? langMatch[1] : '';

  const highlighted = useMemo(() => {
    if (lang && hljs.getLanguage(lang)) {
      return hljs.highlight(rawCode, { language: lang }).value;
    }
    return null;
  }, [rawCode, lang]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-[18px] border-[1.5px] border-[var(--ink)] bg-[var(--card)] text-[var(--foreground)] shadow-[2px_3px_0px_var(--ink-shadow)]">
      <div className="flex h-9 items-center justify-between border-b border-[var(--divider)] bg-[var(--muted)] px-4">
        <span className="font-mono text-[12px] text-[var(--subtle-foreground)]">
          {lang || 'text'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--card)] hover:text-[var(--foreground)] cursor-pointer"
        >
          {copied ? (
            <>
              <Check size={14} strokeWidth={1.75} className="text-[var(--positive)]" />
              <span className="text-[var(--positive)]">Copied</span>
            </>
          ) : (
            <>
              <Copy size={14} strokeWidth={1.5} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto bg-[var(--card)] p-3 text-[12px] leading-relaxed sm:p-4 sm:text-[13px]">
        {highlighted ? (
          <code
            className={`hljs language-${lang}`}
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        ) : (
          <code>{rawCode}</code>
        )}
      </pre>
    </div>
  );
}

export default function MarkdownReader({ content, onNavigateLink }) {
  const cleanedContent = useMemo(
    () =>
      String(content || '')
        .replace(/(\n---\s*\n+)?##\s+Table of Contents[\s\S]*?(?=\n---\s*\n|\n##\s)/i, '\n')
        .replace(/(\n---\s*){2,}/g, '\n---\n'),
    [content]
  );

  return (
    <div className="prose-docs">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, rehypeKatex]}
        components={{
          h2({ children }) {
            const id = slugify(getTextFromChildren(children));
            return <h2 id={id}>{children}</h2>;
          },
          table({ children }) {
            return (
              <div className="my-5 overflow-x-auto rounded-[12px] border border-[var(--border)] bg-[var(--card)]">
                <table>{children}</table>
              </div>
            );
          },
          h3({ children }) {
            const id = slugify(getTextFromChildren(children));
            return <h3 id={id}>{children}</h3>;
          },
          pre({ children }) {
            return <>{children}</>;
          },
          code({ className, children, ...props }) {
            const isBlock = Boolean(className) || String(children).includes('\n');
            if (isBlock) {
              return <CodeBlock className={className}>{children}</CodeBlock>;
            }
            return (
              <code className={className} {...props}>
                {children}
              </code>
            );
          },
          a({ href, children, ...props }) {
            if (href && href.startsWith('#')) {
              return (
                <a
                  href={href}
                  className="text-[var(--accent)] underline underline-offset-2"
                  {...props}
                >
                  {children}
                </a>
              );
            }
            if (href && href.endsWith('.md') && onNavigateLink) {
              return (
                <button
                  type="button"
                  onClick={() => onNavigateLink(href)}
                  className="text-[var(--accent)] underline underline-offset-2 cursor-pointer"
                >
                  {children}
                </button>
              );
            }
            return (
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--accent)] underline underline-offset-2"
                {...props}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {cleanedContent}
      </ReactMarkdown>
    </div>
  );
}
