// Ability text with its statuses marked (Josh 2026-12-02: "Use text highlight / tool tips when abilities
// reference status ailments. Gain [guard up] for 300 ticks."): each status named in the text is set off,
// and hovering it says what it does.
import { Fragment } from "react";
import { STATUS_IDS, statusAbout, statusLook } from "./statusLook";

const nameOf = (id: string) => id.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/** Longest names first, so "Guard Up" wins over a shorter name inside it. */
const NAMES = [...STATUS_IDS].map((id) => [nameOf(id), id] as const).sort((a, b) => b[0].length - a[0].length);
const PATTERN = new RegExp(`\\b(${NAMES.map(([n]) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "g");
const ID_BY_NAME = new Map(NAMES);

/** `text`, each status in it a marked word with its own hover. */
export default function StatusWords({ text }: { text: string }) {
  const parts = text.split(PATTERN);
  return (
    <>
      {parts.map((part, i) => {
        const id = i % 2 ? ID_BY_NAME.get(part) : undefined;
        return id ? (
          <span key={i} className="sp-status-word" title={`${part}: ${statusAbout(id)}`} style={{ ["--c" as string]: statusLook(id).color }}>
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}
