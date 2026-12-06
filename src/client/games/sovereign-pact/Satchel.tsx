// Packing the party satchel at the muster (§9.10; Josh 2026-11-11: "when choosing your scions you should be
// able to fill your satchel with items for the expedition"). A House fills its share of the slots, which
// grows with the Scions it fields, from the consumables it holds at home; what goes unused comes home.
import { Content, type SovView } from "@vibepulse/shared/games/sovereign-pact";
import Amount from "./Amount";
import ItemIcon from "./ItemIcon";

export type Pack = Record<string, number>;

/** The consumables a House may pack: everything it holds that works away from town. */
export function packable(view: SovView): [string, number][] {
  return Object.entries(view.mine?.consumables ?? {}).filter(([id, n]) => (n ?? 0) > 0 && Content.CONSUMABLE_BY_ID.get(id)?.use !== "town") as [string, number][];
}

/** What of `pack` fits `room` slots, in the order it was chosen. */
export function fitted(pack: Pack, room: number): Pack {
  const out: Pack = {};
  let left = room;
  for (const [id, n] of Object.entries(pack)) {
    const k = Math.min(n, left);
    if (k > 0) out[id] = k;
    left -= k;
  }
  return out;
}

/**
 * One satchel's packing. On a 2×4 card each party has its own (Josh 2026-12-05): `party` names it, `fielded`
 * counts the House's Scions in that party, and `reserved` is what the other party's satchel already takes from home.
 */
export default function Satchel({ view, fielded, pack, setPack, party, reserved = {} }: { view: SovView; fielded: number; pack: Pack; setPack: (p: Pack) => void; party?: 0 | 1; reserved?: Pack }) {
  const e = view.expedition;
  const room = (party === undefined ? e?.packRoom?.[fielded] : e?.parties?.packRoom[party][fielded]) ?? 0;
  const items = packable(view)
    .map(([id, n]): [string, number] => [id, n - (reserved[id] ?? 0)])
    .filter(([, n]) => n > 0);
  const packed = Object.values(fitted(pack, room)).reduce((a, n) => a + n, 0);
  const already = (e?.satchel ?? []).filter((x) => party === undefined || x.party === party).length;
  const title = party === undefined ? "The satchel" : `The ${party ? "second" : "first"} party's satchel`;
  return (
    <section className="sp-satchel-pack" aria-label={party === undefined ? "Pack the satchel" : `Pack the ${party ? "second" : "first"} party's satchel`}>
      <h3>
        {title} <small>{fielded ? `${packed} of your ${room} slot${room === 1 ? "" : "s"}` : party === undefined ? "choose who goes first" : "put someone in this party first"}</small>
      </h3>
      {already ? <p className="sp-event__status">The other Houses have packed {already} already.</p> : null}
      {!items.length ? (
        <p className="sp-event__status">Your House holds nothing to pack. The Quartermaster and the shops sell supplies in town.</p>
      ) : (
        <ul className="sp-satchel-pack__list">
          {items.map(([id, held]) => {
            const def = Content.CONSUMABLE_BY_ID.get(id);
            const mine = pack[id] ?? 0;
            const others = packed - Math.min(mine, packed);
            return (
              <li key={id} title={def?.text}>
                <ItemIcon id={id} size={26} />
                <span className="sp-satchel-pack__what">
                  <strong>{def?.name ?? id}</strong> <small>{party === undefined ? "you hold" : "left at home"} {held}</small>
                  <span className="sp-ability__text">{def?.text}</span>
                </span>
                <Amount label={`Pack ${def?.name ?? id}`} max={Math.max(0, Math.min(held, room - others))} value={Math.min(mine, Math.max(0, room - others))} onChange={(n) => setPack({ ...pack, [id]: n })} />
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
