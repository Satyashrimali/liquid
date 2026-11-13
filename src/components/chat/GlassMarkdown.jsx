import { Fragment, forwardRef, useMemo } from 'react';
import { colorVars, splitGlassProps } from '../../context.js';
import { parseInline, parseMarkdown } from '../../lib/markdown.js';
import { cn } from '../../utils';
import { GlassCodeBlock } from './GlassCodeBlock';

const SIZES = {
  sm: { root: 'text-[13px] leading-[1.6]', h: ['text-[1.35em]', 'text-[1.2em]', 'text-[1.08em]'] },
  md: { root: 'text-[15px] leading-[1.65]', h: ['text-[1.45em]', 'text-[1.25em]', 'text-[1.1em]'] },
  lg: { root: 'text-[17px] leading-[1.7]', h: ['text-[1.5em]', 'text-[1.3em]', 'text-[1.12em]'] },
};

const CARET = <span aria-hidden="true" className="lg-caret" />;

/**
 * Renders Markdown, the format AI replies come in: headings, paragraphs, bold /
 * italic / strike, links, inline code, code blocks (as GlassCodeBlock), quotes,
 * nested and task lists, tables and rules. It builds React elements from a
 * small built-in parser, so raw HTML is never injected and unsafe links
 * (javascript:, data:) are dropped. While `streaming`, a caret follows the text
 * and an unfinished code fence still shows as a code block.
 *
 * @param {string} [children] the Markdown (or use `content`)
 * @param {string} [content]
 * @param {boolean} [streaming=false] text is still arriving: caret at the end
 * @param {'sm'|'md'|'lg'} [size='md'] base text size
 * @param {object} [codeBlock] props for every GlassCodeBlock, e.g. { surface: false, lineNumbers: true, highlight }
 * @param {object} [components] replace how parts render: { link, inlineCode, codeBlock, table, heading, blockquote }
 *   each a function receiving the same props the default would get, e.g. codeBlock: ({ code, language }) => <MyCode … />
 * @param {string} [linkTarget='_blank'] target for links that leave the page ('' to keep them in the tab)
 * @param {object} [colors] { text, muted, accent (links), divider }
 * @param {{ root?, heading?, paragraph?, link?, inlineCode?, list?, quote?, table?, hr? }} [classNames]
 * Plus every glass setting (passed on to code blocks).
 */
export const GlassMarkdown = forwardRef(function GlassMarkdown(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    children,
    content,
    streaming = false,
    size = 'md',
    codeBlock,
    components = {},
    linkTarget = '_blank',
    classNames = {},
    className,
    style,
    ...dom
  } = rest;

  const source = typeof content === 'string' ? content : typeof children === 'string' ? children : '';
  const blocks = useMemo(() => parseMarkdown(source), [source]);
  const S = SIZES[size] ?? SIZES.md;

  const inline = (text, keyBase = '') => parseInline(text).map((n, i) => inlineNode(n, `${keyBase}${i}`));

  function inlineNode(n, key) {
    switch (n.type) {
      case 'text':
        return <Fragment key={key}>{n.text}</Fragment>;
      case 'br':
        return <br key={key} />;
      case 'strong':
        return (
          <strong key={key} className="font-semibold">
            {n.children.map((c, i) => inlineNode(c, `${key}-${i}`))}
          </strong>
        );
      case 'em':
        return <em key={key}>{n.children.map((c, i) => inlineNode(c, `${key}-${i}`))}</em>;
      case 'del':
        return (
          <del key={key} className="opacity-70">
            {n.children.map((c, i) => inlineNode(c, `${key}-${i}`))}
          </del>
        );
      case 'code':
        if (components.inlineCode) return <Fragment key={key}>{components.inlineCode({ children: n.text })}</Fragment>;
        return (
          <code key={key} className={cn('rounded-[6px] bg-(--lg-code-inline-bg) px-[0.35em] py-[0.1em] font-mono text-[0.88em]', classNames.inlineCode)}>
            {n.text}
          </code>
        );
      case 'link': {
        const external = /^(https?:)?\/\//i.test(n.href);
        const linkProps = {
          href: n.href,
          title: n.title,
          target: external && linkTarget ? linkTarget : undefined,
          rel: external ? 'noopener noreferrer' : undefined,
          children: n.children.map((c, i) => inlineNode(c, `${key}-${i}`)),
        };
        if (components.link) return <Fragment key={key}>{components.link(linkProps)}</Fragment>;
        return (
          <a
            key={key}
            {...linkProps}
            className={cn('text-(--lg-accent) underline decoration-[color-mix(in_srgb,currentColor_40%,transparent)] underline-offset-2 hover:decoration-current', classNames.link)}
          />
        );
      }
      default:
        return null;
    }
  }

  function block(b, key, caret) {
    switch (b.type) {
      case 'heading': {
        const Tag = `h${Math.min(b.level, 6)}`;
        const sizeClass = S.h[Math.min(b.level, 3) - 1];
        const heading = (
          <Tag key={key} className={cn('m-0 leading-snug font-semibold tracking-tight', sizeClass, b.level > 1 && 'mt-[0.4em]', classNames.heading)}>
            {inline(b.text, key)}
            {caret && CARET}
          </Tag>
        );
        return components.heading ? <Fragment key={key}>{components.heading({ level: b.level, children: heading.props.children })}</Fragment> : heading;
      }
      case 'paragraph':
        return (
          <p key={key} className={cn('m-0', classNames.paragraph)}>
            {inline(b.text, key)}
            {caret && CARET}
          </p>
        );
      case 'code':
        if (components.codeBlock) return <Fragment key={key}>{components.codeBlock({ code: b.text, language: b.lang, streaming: caret && b.open })}</Fragment>;
        return <GlassCodeBlock key={key} {...glass} code={b.text} language={b.lang} streaming={caret && b.open} size={size} {...codeBlock} />;
      case 'quote': {
        const quote = (
          <blockquote key={key} className={cn('m-0 flex flex-col gap-[0.6em] border-l-[3px] border-(--lg-divider) pl-[1em] text-(--lg-muted)', classNames.quote)}>
            {b.children.map((c, i) => block(c, `${key}-${i}`, caret && i === b.children.length - 1))}
          </blockquote>
        );
        return components.blockquote ? <Fragment key={key}>{components.blockquote({ children: quote.props.children })}</Fragment> : quote;
      }
      case 'list': {
        const Tag = b.ordered ? 'ol' : 'ul';
        const task = b.items.every((it) => it.checked !== undefined);
        return (
          <Tag
            key={key}
            start={b.ordered && b.start !== 1 ? b.start : undefined}
            className={cn(
              'm-0 flex flex-col pl-[1.5em]',
              b.loose ? 'gap-[0.6em]' : 'gap-[0.25em]',
              task ? 'list-none pl-[0.2em]' : b.ordered ? 'list-decimal' : 'list-disc',
              'marker:text-(--lg-muted)',
              classNames.list,
            )}
          >
            {b.items.map((it, i) => {
              const last = caret && i === b.items.length - 1;
              const content = it.children.map((c, j) => {
                const lastChild = last && j === it.children.length - 1;
                // tight lists: a lone paragraph renders inline, without a <p>
                if (!b.loose && c.type === 'paragraph')
                  return (
                    <Fragment key={j}>
                      {inline(c.text, `${key}-${i}-${j}`)}
                      {lastChild && CARET}
                    </Fragment>
                  );
                return block(c, `${key}-${i}-${j}`, lastChild);
              });
              return (
                <li
                  key={i}
                  className={cn(
                    'pl-[0.2em]',
                    // space the item's blocks without display:flex, which would hide the bullet
                    (b.loose || it.children.length > 1) && '[&>*+*]:mt-[0.4em]',
                    it.checked !== undefined && !task && '-ml-[1.2em] list-none', // a task item in a bulleted list: the checkbox replaces the bullet
                  )}
                >
                  {it.checked !== undefined ? (
                    <span className="flex items-start gap-[0.5em]">
                      <input type="checkbox" checked={it.checked} readOnly disabled className="mt-[0.35em] size-[0.95em] accent-(--lg-accent)" />
                      <span className="min-w-0">{content}</span>
                    </span>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          </Tag>
        );
      }
      case 'table': {
        const table = (
          <div key={key} className={cn('max-w-full overflow-x-auto rounded-[12px] border border-(--lg-divider)', classNames.table)}>
            <table className="w-full border-collapse text-[0.93em]">
              <thead>
                <tr className="bg-(--lg-head-bg)">
                  {b.header.map((h, i) => (
                    <th key={i} className="border-b border-(--lg-divider) px-[0.9em] py-[0.5em] text-left font-semibold" style={{ textAlign: b.align[i] ?? undefined }}>
                      {inline(h, `${key}-h${i}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((row, r) => (
                  <tr key={r} className="border-b border-(--lg-divider) last:border-b-0">
                    {row.map((cell, c) => (
                      <td key={c} className="px-[0.9em] py-[0.5em] align-top" style={{ textAlign: b.align[c] ?? undefined }}>
                        {inline(cell, `${key}-${r}-${c}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        return components.table ? <Fragment key={key}>{components.table({ header: b.header, rows: b.rows, align: b.align, children: table })}</Fragment> : table;
      }
      case 'hr':
        return <hr key={key} className={cn('m-0 my-[0.4em] h-px border-0 bg-(--lg-divider)', classNames.hr)} />;
      default:
        return null;
    }
  }

  return (
    <div
      ref={ref}
      className={cn('flex min-w-0 flex-col gap-[0.85em] text-(--lg-text) [overflow-wrap:anywhere]', S.root, classNames.root, className)}
      style={{ ...colorVars(glass.colors), ...style }}
      {...dom}
    >
      {blocks.map((b, i) => block(b, i, streaming && i === blocks.length - 1))}
      {streaming && blocks.length === 0 && <span>{CARET}</span>}
    </div>
  );
});
