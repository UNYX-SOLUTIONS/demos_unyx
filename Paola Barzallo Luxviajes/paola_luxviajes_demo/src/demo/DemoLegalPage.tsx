import { useEffect, type ReactNode } from "react";

import { DemoFooter } from "./DemoFooter";
import { DemoHeader } from "./DemoHeader";
import { legalMarkdown } from "./legalDocs";
import { paoLegal, type PaoLegalPageKey } from "./legalData";

import "@/styles/demo.css";

type DemoLegalPageProps = {
  page: PaoLegalPageKey;
};

type TextBlock = {
  type: "h1" | "h2" | "h3" | "p";
  text: string;
  id?: string;
};

type ListBlock = {
  type: "list";
  items: string[];
};

type LegalBlock = TextBlock | ListBlock;
type ParagraphBlock = TextBlock & { type: "p" };
type ChapterBlock = TextBlock & { type: "h2"; id: string };

function parseLegalMarkdown(markdown: string): LegalBlock[] {
  const blocks: LegalBlock[] = [];
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  let list: string[] | null = null;
  let chapter = 0;

  const flushList = () => {
    if (list) {
      blocks.push({ type: "list", items: list });
      list = null;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();

    if (!line.trim()) {
      flushList();
      continue;
    }

    if (line.startsWith("### ")) {
      flushList();
      blocks.push({ type: "h3", text: line.slice(4).trim() });
      continue;
    }

    if (line.startsWith("## ")) {
      flushList();
      chapter += 1;
      blocks.push({
        type: "h2",
        text: line.slice(3).trim(),
        id: `capitulo-${chapter}`,
      });
      continue;
    }

    if (line.startsWith("# ")) {
      flushList();
      blocks.push({ type: "h1", text: line.slice(2).trim() });
      continue;
    }

    if (line.startsWith("- ")) {
      if (!list) list = [];
      list.push(line.slice(2).trim());
      continue;
    }

    flushList();
    blocks.push({ type: "p", text: line.trim() });
  }

  flushList();
  return blocks;
}

function renderInline(text: string): ReactNode[] {
  return text.split("**").map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold text-pao-wine">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export function DemoLegalPage({ page }: DemoLegalPageProps) {
  const data = paoLegal[page];
  const blocks = parseLegalMarkdown(legalMarkdown[page]);
  const firstChapterIndex = blocks.findIndex((block) => block.type === "h2");
  const splitIndex = firstChapterIndex === -1 ? blocks.length : firstChapterIndex;
  const title =
    blocks.find((block): block is TextBlock & { type: "h1" } => block.type === "h1")
      ?.text ?? data.metaTitle;
  const metaBlocks = blocks
    .slice(0, splitIndex)
    .filter((block): block is ParagraphBlock => block.type === "p");
  const contentBlocks = blocks.slice(splitIndex);
  const chapters = contentBlocks.filter(
    (block): block is ChapterBlock => block.type === "h2" && Boolean(block.id)
  );

  useEffect(() => {
    document.title = `${data.metaTitle} · Pao Barzallo`;

    let description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = data.metaDescription;

    let canonical =
      document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `https://paobarzallo.com${data.path}`;

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [data.metaDescription, data.metaTitle, data.path]);

  const renderMetaBlock = (block: ParagraphBlock, index: number) => {
    const className =
      index === 0
        ? "text-xs font-semibold uppercase tracking-[0.2em] text-pao-wine"
        : index === 1
          ? "text-sm text-pao-muted"
          : "mt-4 border-l-2 border-pao-wine/30 pl-4 text-sm font-semibold text-pao-wine";

    return (
      <p key={`meta-${index}`} className={className}>
        {renderInline(block.text)}
      </p>
    );
  };

  const renderContentBlock = (block: LegalBlock, index: number) => {
    switch (block.type) {
      case "h2":
        return (
          <h2
            key={block.id ?? `h2-${index}`}
            id={block.id}
            className="mt-12 border-t border-pao-wine/15 pt-8 font-pao-display text-2xl leading-snug text-pao-wine first:mt-0 sm:text-3xl"
          >
            {renderInline(block.text)}
          </h2>
        );
      case "h3":
        return (
          <h3
            key={`h3-${index}`}
            className="mt-7 font-pao-body text-lg font-semibold leading-snug text-pao-wine sm:text-xl"
          >
            {renderInline(block.text)}
          </h3>
        );
      case "p":
        return (
          <p
            key={`p-${index}`}
            className="mt-4 text-[0.98rem] leading-7 text-pao-ink/85"
          >
            {renderInline(block.text)}
          </p>
        );
      case "list":
        return (
          <ul
            key={`list-${index}`}
            className="mt-3 list-disc space-y-2 pl-5 text-[0.98rem] leading-7 text-pao-ink/85 marker:text-pao-wine/60"
          >
            {block.items.map((item, itemIndex) => (
              <li key={`${index}-${itemIndex}`}>{renderInline(item)}</li>
            ))}
          </ul>
        );
      default:
        return null;
    }
  };

  const renderChapterLinks = () =>
    chapters.map((chapter) => (
      <a
        key={chapter.id}
        href={`#${chapter.id}`}
        className="block border-l border-transparent py-1 pl-3 text-sm leading-5 text-pao-ink/75 transition-colors hover:border-pao-wine/40 hover:text-pao-wine"
      >
        {renderInline(chapter.text)}
      </a>
    ));

  return (
    <div className="pao-demo min-h-screen bg-pao-ivory font-pao-body text-pao-ink antialiased">
      <DemoHeader forceSolid navHrefPrefix="/demo" />

      <main className="pao-legal-main mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start">
          <aside>
            <details className="rounded-sm border border-pao-wine/15 bg-white/40 p-4 lg:hidden">
              <summary className="cursor-pointer font-pao-display text-lg text-pao-wine">
                Índice de capítulos
              </summary>
              <nav aria-label="Índice de capítulos" className="mt-3 grid gap-1">
                {renderChapterLinks()}
              </nav>
            </details>

            <nav
              aria-label="Índice de capítulos"
              className="hidden lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:pr-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pao-wine">
                Índice
              </p>
              <div className="mt-3 border-l border-pao-wine/15 pl-1">
                {renderChapterLinks()}
              </div>
            </nav>
          </aside>

          <article className="min-w-0 max-w-3xl">
            <a
              href="/demo"
              className="text-sm font-semibold text-pao-wine/70 transition-colors hover:text-pao-wine"
            >
              ← Volver al inicio
            </a>

            <header className="mt-8 border-b border-pao-wine/15 pb-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-pao-wine">
                Documento legal
              </span>
              <h1 className="mt-3 font-pao-display text-4xl leading-[1.05] text-pao-wine sm:text-5xl lg:text-[3.75rem]">
                {title}
              </h1>
              <div className="mt-5 space-y-2">
                {metaBlocks.map(renderMetaBlock)}
              </div>
            </header>

            <div className="pao-legal-content mt-8">
              {contentBlocks.map(renderContentBlock)}
            </div>
          </article>
        </div>
      </main>

      <div className="pao-legal-footer">
        <DemoFooter navHrefPrefix="/demo" />
      </div>
    </div>
  );
}
