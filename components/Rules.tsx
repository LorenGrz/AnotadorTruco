import { useCallback, useState } from "react";
import { RULES, type Block } from "@/lib/rules";
import { arrowKeys, AutoHeight, observeSize } from "./ui";

function RuleBlock({ block }: { block: Block }) {
  switch (block.kind) {
    case "p":
      return <p className="leading-relaxed">{block.text}</p>;
    case "note":
      return (
        <p className="border-l-2 border-acento pl-3 text-sm leading-relaxed text-apagado">
          {block.text}
        </p>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List
          className={`flex flex-col gap-2 pl-5 leading-relaxed ${block.ordered ? "list-decimal marker:font-display marker:text-acento" : "list-disc marker:text-veta"}`}
        >
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              {item}
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="text-apagado">
              {block.head.map((h) => (
                <th key={h} scope="col" className="pb-2 font-normal">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row[0]} className="border-t border-veta">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="py-2.5 pr-3 font-normal">
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={i}
                      className="py-2.5 pr-2 font-display tabular-nums"
                    >
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      );
  }
}

type Pill = { left: number; width: number };

export function Rules() {
  // `dir` is where the new tab sits relative to the old one, so the panel slides in from that side.
  const [{ tab, dir }, setView] = useState({ tab: "basico", dir: 0 });
  const [pill, setPill] = useState<Pill | null>(null);
  const index = RULES.findIndex((s) => s.id === tab);
  const section = RULES[index];

  const select = (j: number, from: HTMLElement) => {
    const next = RULES[j];
    if (!next || next.id === tab) return;
    setView({ tab: next.id, dir: Math.sign(j - index) });
    // Back to the top of the sheet: the new tab starts at its first line.
    from
      .closest("[data-sheet-scroll]")
      ?.scrollTo({ top: 0, behavior: "smooth" });
  };

  // The active tab reports where it is, so the pill can glide to it and the row can scroll to show it.
  // Observed, not read once: on first open the sheet is not laid out yet and the tab has no size.
  const measure = useCallback((el: HTMLButtonElement | null) => {
    if (!el) return;
    return observeSize(el, () => {
      if (!el.offsetWidth) return;
      setPill({ left: el.offsetLeft, width: el.offsetWidth });
      // Center the tab in its row; only the row scrolls, never the sheet.
      const row = el.parentElement;
      row?.scrollTo({
        left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2,
        behavior: "smooth",
      });
    });
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <div
        role="tablist"
        aria-label="Secciones del reglamento"
        className="relative -mx-6 flex gap-1 overflow-x-auto px-6 [scrollbar-width:none]"
      >
        {pill && (
          <span
            aria-hidden
            className="tab-pill absolute top-0 left-0 h-10 rounded-full bg-texto"
            style={{
              width: pill.width,
              transform: `translateX(${pill.left}px)`,
            }}
          />
        )}
        {RULES.map((s, i) => (
          <button
            key={s.id}
            ref={s.id === tab ? measure : undefined}
            type="button"
            role="tab"
            id={`tab-${s.id}`}
            aria-selected={s.id === tab}
            aria-controls="rules-panel"
            tabIndex={s.id === tab ? 0 : -1}
            onClick={(e) => select(i, e.currentTarget)}
            onKeyDown={(e) => {
              const from = e.currentTarget;
              arrowKeys(e, i, RULES.length, (j) => select(j, from));
            }}
            className={`relative h-10 shrink-0 rounded-full px-4 text-sm text-apagado transition-colors duration-300 aria-selected:text-fondo ${pill ? "" : "aria-selected:bg-texto"}`}
          >
            {s.title}
          </button>
        ))}
      </div>
      <AutoHeight>
        <div
          key={tab}
          id="rules-panel"
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          className={`flex flex-col gap-4 ${dir > 0 ? "slide-from-end" : dir < 0 ? "slide-from-start" : ""}`}
        >
          {section?.blocks.map((b, i) => (
            <RuleBlock key={i} block={b} />
          ))}
        </div>
      </AutoHeight>
    </div>
  );
}
