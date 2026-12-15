import { useState } from "react";
import { RULES, type Block } from "@/lib/rules";
import { arrowKeys } from "./ui";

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

export function Rules() {
  const [tab, setTab] = useState("basico");
  const section = RULES.find((s) => s.id === tab);

  return (
    <div className="flex flex-col gap-5">
      <div
        role="tablist"
        aria-label="Secciones del reglamento"
        className="-mx-6 flex gap-1 overflow-x-auto px-6 [scrollbar-width:none]"
      >
        {RULES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            id={`tab-${s.id}`}
            aria-selected={s.id === tab}
            aria-controls="rules-panel"
            tabIndex={s.id === tab ? 0 : -1}
            onClick={() => setTab(s.id)}
            onKeyDown={(e) =>
              arrowKeys(e, i, RULES.length, (j) => setTab(RULES[j]?.id ?? tab))
            }
            className="h-10 shrink-0 rounded-full px-4 text-sm text-apagado transition-colors aria-selected:bg-texto aria-selected:text-fondo"
          >
            {s.title}
          </button>
        ))}
      </div>
      <div
        id="rules-panel"
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        className="flex flex-col gap-4"
      >
        {section?.blocks.map((b, i) => (
          <RuleBlock key={i} block={b} />
        ))}
      </div>
    </div>
  );
}
