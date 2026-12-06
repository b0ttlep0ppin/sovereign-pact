// One line of what an event did. A wound's line also shows its d20 on the injury table, worst to best,
// with the rung it landed on (Josh 2026-12-06: "wounds from town events can kill just show the roll on the table as well").
import { Content } from "@vibepulse/shared/games/sovereign-pact";

interface Line {
  text: string;
  open: boolean;
  roll?: { table: string; roll: number; result: string };
}

export default function ToldLine({ line }: { line: Line }) {
  const r = line.roll;
  const table = r ? Content.INJURY_TABLES.find((x) => x.id === r.table) : undefined;
  return (
    <li className={line.open ? undefined : "is-private"}>
      {line.text}
      {r && table ? (
        <ol className="sp-injury__ladder sp-told__ladder" aria-label={`${r.table} injury table, the die on ${r.roll}`}>
          {table.results.map((x, i) => {
            const from = i ? table.results[i - 1]!.max + 1 : 1;
            const span = x.max >= 99 ? `${from}+` : from === x.max ? `${from}` : `${from}–${x.max}`;
            return (
              <li key={x.id} className={`sp-injury__rung sp-injury__rung--${x.band}${x.id === r.result ? " is-hit" : ""}`} title={`${span}: ${x.name}. ${x.text}`}>
                <small>{x.id === r.result ? r.roll : span}</small>
              </li>
            );
          })}
        </ol>
      ) : null}
    </li>
  );
}
