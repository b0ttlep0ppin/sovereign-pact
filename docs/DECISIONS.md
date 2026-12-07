# Decisions log — The Sovereign Pact

Newest first. Each entry: date, decision, who decided, where it lands in SPEC.md.

## 2026-12-07 (Josh, 13a): deeper talk at the fire
- Josh: "Some of the campfire chats are pretty thing, could use some more depth to them." 35 new scenes run four to six lines, about why a Scion marches, the first thing they killed, what is left of a House when the Pact ends, a tithe vote one rival argued against, and the fallen remembered by something other than how they died. Twelve of the thinnest old scenes (count_the_stars, old_gods, the_road_back, home_letters and others) are carried past their punchline to a real exchange.
- Scenes can now turn on what A carries: `injured:<table>` (a lasting injury from head, body, arms, legs or sanity), `changed`, `trait:<id>` (cruel, devout, heretic, kindly, nightmares, doomed, lucky, curious), `crowd` (five or more at the fire), and `early`/`late` (Year 4 or before, Year 10 or after). Lines may name `{job_a}`, `{job_b}` and `{year}`. A scene may run to ten lines (was six).

## 2026-12-07 (Josh, 12z): eleven more expedition events for the late Years
- Josh: "Also seen some repeat events, if you need to add more its fine so there is more variety … Make sure you remember the previous guidelines I gave about creating events though." 12w already keeps an event from coming twice in a campaign. Eleven general events are added, each at expedition levels 5 or later, since that is where the pool thinned for him: The Pit of Hands, The Stray Shadow, The Oath-Inker (each Scion), The Hanged Orchard, The Mirror Knight, The Name Broker (secret), The Rocking Cradle, The Inked Man, The Wolf in the Steward, The Hour Buyer and The Rift Midwife. Each option names its Scion by a rule that fits the story (the fastest dives, the one with the spear lowers its haft, your Soothsayer reads). Job and gear options appear only when someone fits. Every option carries a real boon or bane (finds that match the text, growth, blessings, injuries, curses, harder fights, Doom), and each outcome gets one beat of aftermath.

## 2026-12-07 (Josh, 12y): some monsters strike and follow up; telegraphs layer; more roots and pulls
- Josh: "monsters in some cases do damage immediately and then a follow up attack, only when it makes sense don't need to change them all." An ability may name a `followUp`: once it lands, the same enemy starts winding up that charged, telegraphed move on the same mark (it follows the target if the move homes). Eighteen heavy brutes do it, each with a blow then its own area move: the ogre's Smash then Stomp, the mammoths' Trunk Slam then Trample, the kraken's Crushing Coils then Tidal Slam, the cyclops' Club Smash then Boulder Toss, and so on. The follow-up keeps its cooldown, and nothing follows up while the enemy is already winding up.
- Josh: "Or maybe they like to layer telegraphed attacks together so that its harder to evade them." An enemy aiming a telegraphed move scores 4 for each cell it covers just beside an ally's warned area (10 per Scion hit), so a second warning tends to land where the party would step out of the first.
- Josh: "Or maybe more monsters root, or displace scions into them." Six more blows root (35%, 150 ticks): the treant, clay armor, hippo, flesh mass, shoggoth and yeti. Seven grasping blows pull the target one rank forward: the giant squid, flesh mass, shoggoth, melusine, devil tree, wheeled flesh mass and vine golem.

## 2026-12-07 (Josh, 12x): 6-Scion cards; big parties meet more and tougher foes; enemies hit harder, Durability grows slower
- Josh: "some \"6 SCION\" expeditions may make sense, as these would feel better in 3 house games in particular so you can all still bring two scions." Cards now come for 4 (weight 60), 6 (15), 8 (17) or 2×4 (8); with three Houses a 6's weight is 35.
- Josh: "8 scion battles I feel like we outnumber them dramatically". A fight for 5–6 Scions takes each role halfway (rounded up) from the template's 4-party column to its 8-party one; above 4 Scions the template's front role (fodder, else swarm, else bruiser) gets 2 more foes (1 for 5–6), and every foe has 20% more HP (`encounters.bigParty`). Bosses keep their own big-party rules (11l, 11y).
- Josh: "we might be mitigating too much damage, and hit location durability might be creeping up too fast, didn't seem like we have rolled many injuries in a while … Increasing damage a bit alongside the crit change from earlier". Enemy damage × 1.3 (was 1.15), and their level term 0.02 a level (was 0.015): about 16% more at level 1 and 20% more at level 8. Durability grows half a point a level (was 1).

## 2026-12-07 (Josh, 12w): no expedition event twice in a campaign; Conjurer calls come faster
- Josh: "seen some repeat events … the event that offers the dumbest among you a sagacity growth if you talk to them two separate times". An expedition kept its own list of events met, so another expedition could draw the same one. The campaign now remembers every expedition event met (`tripSeen`), and a node draws only events not met before while any fresh one fits it; a met one comes round again only when none is left.
- Josh: "Conjurer cast times are also probably too long in general." Every Conjurer charge is about 40% shorter: Crows, Lantern and Banish 60 ticks (were 100), Hound and Imp 100 (150), Sentinel 150 (250), Choir 200 (300), Wyrmling 250 (400), Swarm 120 (200), and the Hollow Host 200 (300, set this morning).

## 2026-12-07 (Josh, 12v): the level curve keeps climbing; big and easy missions pay less; Arcana 20%
- Josh: "in general things are too easy. Especially 8 scion battles … they reward insane amounts of XP (like 4-5 levels per mission sometime) … The difficulty level of the expeditions should probably continue to increase seems like its still difficulty 5-6 at year 11. We can keep the occasional weak expedition offering for training up replacements but … they should be incentivized to do harder missions." He was level 25–26 in Year 12–13.
- The Year's band now climbs to match par (3 × card level, §14.2): Years 1–3 levels 1–3, 4–6 3–4, 7–9 4–6, 10–12 6–8, 13–15 7–9, 16–19 9–10, 20 10. The Cursed King (Year 10) is fought at level 7 (was 6), the Unknown Mother (Year 15) at 9 (was 8).
- The floor card for 4 is, 40% of the time, a training card two levels under the band (`gate.training`).
- XP against par (`progression.par`): −10% for each level a Scion stands above 3 × the mission's level, down to 25%; +5% for each level below, up to +30%. A level-25 Scion on a level-7 card earns 60%. Sorties are measured the same way. JP is untouched.
- Kill pay is shared once more than 4 Scions fight (`progression.killShare`): an 8-Scion battle pays each Scion half a kill's worth per foe.
- Josh: Arcana "seem to have completely disappeared … as long as they scale with settlement year appropriately you can make them 20% or so". The chance of any unmet Arcana on an expedition is 20% (was 6%); they already fight at least at the Year's band (11y), which now climbs.

## 2026-12-07 (Josh, 12u): a cache lists its finds by name alone
- Josh: "when you find caches it should just be like \"fine greataxe\" \"masterwork greataxe\" etc". The cache card's lines read "The party carries the Fine Greataxe." and "The haul: +3 Iron."; now they read "Fine Greataxe" and "3 Iron". Other outcome cards keep their sentences.

## 2026-12-07 (Josh, 12t): a blessing is told once
- Josh sent The Hoarfrost Hermit's outcome card showing "Benedicta gains Stout-Hearted." twice. A blessing's trait sits in both the Scion's traits and their blessings, and the card counted both. It now counts it once and says how long it lasts: "Benedicta gains Stout-Hearted for 2 Years."

## 2026-12-07 (Josh, 12s): a find is what the text says it is
- Josh: "shouldn't give a bow if it says ring" (The Ice Bridge's traveller "gives thanks with a ring", and the House got a Common Bow). Expedition item effects rolled from every base. They now take `of` like town effects do, and 60 outcomes that name what they give (a ring, a bow, a sword, a blade, a mask, a horn, a candle) roll only from that kind: a blade is a sword or knife, a mask is head armor, a horn is an instrument, a candle, lamp, book or belt is a charm, a trinket or curio any accessory. Two town outcomes got the same fix. A find that names its kind is never swapped for a named piece of another kind. A test fails if an outcome naming a ring, bow, sword, axe, spear or lance, staff or shield rolls anything else.

## 2026-12-07 (Josh, 12r): one tooltip per unit on the battle grid
- Josh: "mouse hovering a unit with a telegraphed move should have the unit, terrain and telegraphed move etc when appropriate. All these tool tips should combine probably". A unit stands over its cells, so the cell's tooltip (ground, incoming telegraph) never showed, and its status icons, hit chance and House arms each had their own. Now the unit's tooltip lists, in order: name, HP and House; what Lore reads of it; the hit chance while aiming; each status with what it does; the move it is winding up; each telegraphed move coming at its cells; and the ground under it. The pieces inside the unit no longer carry their own tooltips. Empty cells keep theirs.

## 2026-12-07 (Josh, 12q): the Hollow Host comes sooner; Pact of Blood costs half a turn
- Josh: "make hollow host like 300 ticks, and make blood pact only cost half ct". Call the Hollow Host charges 300 ticks (was 500, about three turns at Speed 10 before Acuity shortens it). Pact of Blood now costs 50 CT, so its user acts again in half the usual time.

## 2026-12-07 (Josh, 12p): orders that take flaws and Curses away
- Josh: "can you remove curses and negative traits somehow?" Before this only one event could lift a curse, and only from gear. Each purely harmful trait now names the building that cures it (`cure` in traits.json), and three level-2 Year orders take one away from the Scion put forward: the Training Ground's "Break a bad habit" (25 Gold, 10 Grain: Sluggish, Craven, Clumsy, Loud), the Infirmary's "Treat a weakness" (3 Essence, 25 Gold: Glass Jaw, Frail, Bleeder, Nearsighted, Brittle Mind, Nightmares) and the Chapel's "Exorcism" (6 Essence, 20 Gold: Doomed and the three Curses; it also lifts a curse from one piece of cursed gear they wear). If the Scion holds several, one is picked at random. The order is refused when the Scion has nothing that building can take. Trade-off traits (Heretic, Cruel, Hot-Headed) stay, since they also help, and so does a flaw that a blessing granted.

## 2026-12-07 (Josh, 12o): staves scale with item level
- Josh: "Higher ilvl staves should continue to scale spells". A staff's spell damage was a flat +10% at any level or quality, while spells themselves scale only with the caster's level. Now it is (10 + 0.5 per item level) × its quality (Crude 0.9 to Relic 1.3; `items.staffSpellPerIlvl`): a Common staff gives 11% at item level 1, 20% at 20 and 25% at 30; a Masterwork at 30 gives 30%. The item card shows the figure. Its Max MP +10% is unchanged.

## 2026-12-07 (Josh, 12n): rings carry a property; big weapons held in front at rest
- Josh: "crafted a ring with no stats at the jeweler". A ring, amulet or charm has no stats of its own, and a Common piece rolled no properties, so it did nothing. Accessories now roll one property more than other gear of their tier (`items.accessoryExtraProps`): Crude and Common 1, Fine 2, Masterwork 3, Relic 3–4. A propertyless one in a restored save gets one when the campaign resumes; one already in a running game stays as it is.
- Josh: "great sword sprite rendering behind scion". The LPC cut gives the greatsword, greataxe, maul, spear and staff only a behind-the-body layer in the rest row, so the gripping hand vanished behind the weapon. That row is now drawn a second time in front (client `REST_IN_FRONT`); their attack rows keep their own layering.

## 2026-12-06 (Josh, 12m): a step after starting a charge
- Josh: "if using an ability with a charge time you don't get a chance to 'move' after wards", then chose "Allow one step after starting" over keeping SPEC §10.5's "cannot Move" while charging. A commanded Scion who begins a charged ability without having moved keeps the turn and may step, as after any action (10l); the ability stays aimed at the cell chosen (homing ones still follow their target). Once the turn ends they cannot move again until it lands. Gambits still move only before acting.

## 2026-12-06 (Josh, 12l): Twin Cast, Counter Arrow, Counter Magic
- Josh: "investigate adding a 'chance to twin cast' passive, and a 'counter spell' passive and 'counter arrow' passive, put twin cast on abjurer counter arrow on sword saint and counter spell on ravager". Each is a 2-point, 250 JP passive at 25% (first pass).
  - Twin Cast (Abjurer): a spell paid for with MP (not a summon, Form or song) may go off again for free. A single-target echo turns to another target it can reach, one still without the spell's first status if there is one, else the same target; an area echo lands on the same cells. Charged spells echo when they land.
  - Counter Arrow (Sword Saint): a ranged physical hit that does damage has a 25% chance to be answered with an Attack on the shooter, wherever they stand.
  - Counter Magic (Ravager): the same for a damaging magic hit. Named so, not "Counter Spell", because the Abjurer already has Counterspell (a Dispel on an ally targeted by a spell); Josh may rename it.
  - A new battle event `passive` puts the passive's name over the unit's head and in the log.

## 2026-12-06 (Josh, 12k): event wounds can kill again, and show their roll
- Josh: "wounds from town events can kill just show the roll on the table as well". 12f's rule that an event's wound never kills is undone: the d20 lands where it lands. Each wound an event (on the road or in town) rolls now goes on its outcome card as a line, "Pavia's wound: 2 of 20 on the Head table. Skull crushed.", with the injury table drawn under it, worst to best, and the die's rung lit (client `ToldLine.tsx`, the battle's ladder look). The rolls pass from `befall` to `tell()` through `s.rolls`, which `snap()` opens and `tell()` clears, so it never outlives a move.

## 2026-12-06 (Josh, 12j): Draw Cut and Sheathe cost no TP
- Josh: "for sword saint draw cut should just generate TP not cost TP since its first turn of combat, and it should also get the bonus if you use sheathe the previous turn, and sheathe should not cost TP just generate it". Draw Cut costs nothing and gains TP on a hit like the Attack; Sheathe costs nothing and still grants its 15 TP. Sheathe leaves a `sheathed` flag that the next turn's start turns into `turn.sheathed`, so Draw Cut's +50% crit holds on the first turn of the battle or the turn straight after a Sheathe, and lapses after that turn. Iaijutsu's free technique now falls on the first sword technique that costs TP.

## 2026-12-06 (Josh, 12i): the Vault pays Gold
- Josh: "treasury should just give some gold income in addition to bonus treasury score". The Vault keeps its Treasury bonus, theft immunity, interest and Relics bonus, and now also pays 5, 10 and 15 Gold a Year by level (`town.vaultGold`), tithed like the Gold Mine's (8, 14, 20), which stays the bigger earner. The Reckoning breakdown shows it as "Vault, level N".

## 2026-12-06 (Josh, 12h): a charmed Scion acts by themself
- Josh: "when players are charmed they shouldn't get to control their characters, it should just attack their friends or whatever, if they get to act they'll just defend and do nothing". Charm joins Fear, Berserk, Confusion and Madness in taking the choice away (§10.8): the battle never waits on a House for a charmed Scion, and "Gambits" never run for them either. On their turn they pick at random among the harmful things they can do now (the Attack and any damaging foe-side ability they can pay for) and turn it on the nearest of their own side; with nothing they can do, they Wait. A charmed foe does the same to its own side.

## 2026-12-06 (Josh, 12g): more Stone, less Timber, cheaper Iron; Sorties pay in materials
- Josh, on the audit (12e): "yeah increase stone utilization, decrease timber a bit, cheapen iron usage slightly". Buildings and Commons projects: level 1 now asks for Stone too, Timber is down about a fifth, Stone up at levels 2 and 3, Iron down about a fifth (`town.costs`). Orders: Drill 7 Iron, Copy the bestiary 8 Timber, Craft a Common piece 16 Iron, a Fine piece 32 Iron and 15 Gold, Wyrmbone 27 Iron, Bombs 8 Timber and 4 Iron, Void lamps 9 Iron, the Gold Mine's deep vein 8 Timber, 10 Stone and 10 Grain, the Watchtower's signal fires 8 Timber and 8 Stone. Re-run of the audit: Houses now spend about 102 Stone a campaign (was 82) and end with 14 spare (was 38); Timber ends at 14 (was 9).
- Josh: "escort a caravan gives 20 gold, maybe the other ones should give some resources as well". A won Sortie pays its card's materials: Patrol the walls 10 Grain and 8 Stone, Hunt the marsh 12 Grain and 6 Timber, Dig the old mine 12 Iron and 6 Stone (Sortie `resources`).

## 2026-12-06 (Josh, 12f): the off hand, the dice, event wounds, whole terrain symbols
- Josh: "your dual wielding changes are on the wrong hand". In the side rows the off-hand weapon is now the far hand's: the main hand's resting blade, turned around so it points back behind the body, held there through every frame. The portrait row still mirrors it into the other hand.
- Josh, on "The dice: 67 of 100. The worst that could fall": "how does this make any sense". The dice line now always reads higher as better. The table's outcomes are laid worst to best and the roll keeps its place within the outcome it fell on, so the worst outcome of a 50/50 shows a number from 1 to 50.
- The same card said the Scion "comes back with straw in their lungs", then that they died. An event's injury roll (on the road or at home) no longer kills: a killing result becomes the worst result on that table that leaves them alive. Events that mean to kill use `scion_lost`.
- Josh: "terrain patterns are being sliced through by the square borders". The pattern repeats only as many whole symbols as fit (`background-repeat: space`).

## 2026-12-06 (Josh, 12e): the Forge runs on Iron; a resource audit
- Josh: "probably shouldn't use much stone or timber when building items at the forge. Should mostly be metal since its a forge". Craft a Common piece now costs 18 Iron (was 15 Iron, 5 Timber); Craft a Fine piece costs 35 Iron and 15 Gold (was 30 Iron, 10 Stone). Forge with Wyrmbone is unchanged (30 Iron, 1 Wyrmbone).
- The audit he asked for ("which resources are in demand... are these resources all roughly as valuable as each other"), from 8 bot campaigns of 2 Houses (per House per campaign, to about Year 13): Gold in 775, out 743 (the currency of shops, promotions and upkeep); Grain in 254, out 182 (upkeep, crises, expedition costs), ending with 86 spare; Timber in 125, out 158 (106 of it on building), ending with 9, the tightest; Stone in 104, out 82, ending with 38 spare, the least wanted, since only level 2 and 3 buildings and crises ask for it; Iron in 70, out 38, ending with 33, though bots never give Year orders, where Iron goes (Forge, Workshop, Training Ground); Essence in 11, out 5, the rarest by far (Shrine, traits, a few drops), wanted by the Jeweler, Chapel, Infirmary, Shrine, Crypt and every level 3 expensive building. Producers make Timber, Stone and Iron at the same rate from buildings of the same cost, so supply treats them as equals; demand does not.

## 2026-12-06 (Josh, 12d): terrain fills its whole square
- Josh asked to see "what a full square pattern would look like? Maybe with no highlighting?" and on the mock-up said "I think that looks good actually". A ground cell now repeats its kind's symbol across the whole square in the kind's colour, with no tint and no coloured border. The corner glyph stays only for screen readers; the cell's title still names the ground and says what it does. Josh: "might as well keep the pattern under the red": a telegraphed cell, and a cell being aimed at, draws its colour over the pattern rather than hiding it.

## 2026-12-06 (Josh, 12b–12c): battle terrain; Mulligan and Loaded Dice reach a cross
- 12b. Josh: "Lets add some combat terrain, doesn't have to be anything crazy but some squares cost extra CT to move through, provide evasion bonus, maybe block LOS, maybe theres a leyline that can amp magic damage taken/dealt out etc etc. Just some flavor and more reasons to move aorund", then "enemies can have terrain too, and they can be elemental modifiers as well I realise, but incoming and outgoing. Maybe even enemy moves affect terrain as riders to their damage". Ten kinds in content/terrain.json (SPEC §10.1): Mire, Briar, Standing Stone, Leyline and a ground for each element. Encounters and boss fights lay 1–3 cells on each side (`combat.terrain.perSide`) from the pool's kinds, from their own RNG so the fight's rolls stay as they were. A boss's telegraphed or charged elemental area ability (shape not `all`) leaves its element's ground on the cells it struck for 300 ticks (`combat.terrain.ticks`); scorched ground replaces what was there, except a Standing Stone. "Line of sight" reads as: a Standing Stone nearer the Front in a unit's row keeps ranged attacks and single-target spells off it; area attacks and melee are not blocked. Bots step around Mire and into Briar when choosing where to move; they do not yet seek Leylines.
- 12c. Josh: "mulligan and loaded dice should be aoe at least a bit considering their cost". Both now take a cross (the ally and those beside them).

## 2026-12-06 (Josh, 12a+): Scylla is under only while the Undertow gathers
- Josh: "she should probably jsut be submerged while casting it and then pop up for a bit". Her Dive is gone, and so is Submerged at her second phase. An enemy ability may name a `chargeStatus`, a status on the user for as long as its charge gathers; each Undertow's is Submerged, so she sinks as she starts it and surfaces as it breaks (about 30 ticks). The Undertow comes every third turn in her first phase and every other turn in her second.

## 2026-12-06 (Josh, 12a): Scylla brings the undertow from the start
- Josh: "bosses may be depending on generating TP too much so they aren't getting to cast their big abilities? Scylla over here for example is kinda chilling". No boss spends or waits on TP; their gambits run on turn counts and phases. Scylla was the one regular boss whose first phase held none of her big moves: the Undertow came only below half HP and only while submerged, so a party that burst her past half barely saw it. Now every third turn of her first phase the Undertow (charged, telegraphed) rises through one column, Front, then Middle, then Back. In her second phase she stays under for 120 ticks, not 200 (about one or two of her turns), dives every fifth turn, not every fourth, and keeps the every-third-turn Undertow when she is up (Josh: "how long til scylla surfaces?": she had been under about 70% of the time). An audit of all 53 bosses found no other whose opening phase lacks an area, charged or heavy ability (the Cursed King's first form is a duel by design; the End Ruler opens with its Decree).

## 2026-12-06 (Josh, 11z): CT on the party cards; numbers for what seeps back
- Josh: "theres a little room to the right of durability for a 'CT: ' label in the party screen". Each frame's vitals carry the unit's CT, and each Scion's card shows "CT: n" beside the Durability figure.
- Josh: "MP Regen should pop up over your head, or HP ticks, including when you defend or a song processes". MP, TP and Sanity given back without a spell (Meditation and the other per-100 passives, MP/TP Regen, Chorus songs, Attuned and Resolute, Quiet Mind on Defend, Mana-thirst, a restoring spell) are a `restore` event: a "+3 MP" (blue), "+5 TP" (amber) or "+2 San" (lilac) over the head and a log line. HP ticks already popped as heals. A Defend pops "Defend" over the defender.

## 2026-12-06 (Josh, 11y): Arcana keep pace with the Year and with big parties
- Josh: "arcana seem scaled for 4 person parties, 8 person party just annihilated it. Also should probably scale with party levels too (or more likely, settlement year makes more sense)". An Arcana (a node or an Arcana Hunt) now fights at the card's level or the top of the Year's band (§9.1), whichever is higher. A boss with no adds (every Arcana, some others) facing more than four Scions takes, for each Scion over four, +25% HP and +10% damage (`bigParty.soloHpPerScion`, `soloDamagePerScion`), and is Quickened for the battle (acts twice as often; a Vagabond can steal it). Bosses with adds keep 11l. Bot sims, 22 Arcana × 2 seeds: the party ends with 79% HP against 4 Scions and 82% against 8 at level 3 (it was 88% before); 76% and 79% at level 5.

## 2026-12-06 (Josh, 11x): clearing ground yields what stood there
- Josh: "maybe clearing the blocked slots in your keep could give a little resource of the thing you are clearing too, like if you clear trees could get timber etc." At the Reckoning a cleared cell pays its House: trees 8 Timber, fields 8 Grain, rocks 8 Stone, graves 3 Essence (`assignments.clearYield`), about a level-1 producer's Year. The log names it, and the square's tooltip says what it will give.

## 2026-12-06 (Josh, 11t–11w): crits break parts, repeat injury rolls get worse, summons scale with Sagacity, bigger spoils
- 11t. Josh: "Maybe crits should deal full damage to a body part or increased damage to it at least." A crit takes its whole damage from the location's Durability (`critDurabilityPct` 100); other blows still take 55%.
- 11u. Josh: "Consecutive injury rolls in one battle should probably start having injury step penalties." Each earlier roll on a body table that battle costs one step on the next, to −3 at most (`injury.again`, `againMax`). Sanity rolls neither count nor pay. The dice popup and log name the penalty.
- 11v. Josh: "Do summoned creatures scale off any stats? ... maybe sagacity + acuity". They already struck by the summoner's level and Acuity and took a share of their max HP. Now Sagacity adds 1% summon HP per point (`summons.sagacityHpPct`), and a summon's shield (the Shield Drone's) grows by the same share. No summon heals today.
- 11w. Josh: "Post battle rewards could be bigger allotments, like 1-2 timber 1-2 grain are pretty boring." Each drop-table hit is now 3–6 of a common material + level/2 (was 1 + level/3), Essence 2–3 + level/3 (was 1 + level/4), a rare material 1–2 (was 1). Sortie finds use the same rolls (`loot.qty`, `dropRolls`).

## 2026-12-06 (Josh, 11s): a failed Fated Encounter hurts much more
- Josh: "Need harsher penalties for failing a fated encounter, possibly buildings destroyed, possible scion / recruit deaths, more doom potentially, etc. It was bad but not bad enough to justify fleeing from a demon invasion". The Devastation (§3.3) now razes one House building outright (every level, Walls don't stop it), then ruins 2–4 more levels (was 1–3; Walls still spare one a level). The sack kills 1–2 recruits in every House, and in each House a Scion or Retired Scion left at home (not on the expedition or a Sortie) dies at 40%, 10 less per level of Walls; the Chronicle records them with the cause `sack`. Stores lose 35% (was 25%), Accord −25 (was 20), Doom +35 (was 25), the Nest's failure Doom +50 (was 40). Forced expeditions are unchanged. All of it is in `TUNING.devastation`. Bot sims (6 campaigns, 2 Houses, bots lose every mandatory fight as before): the city now falls in Years 11–14 rather than 15.

## 2026-12-06 (Josh, 11r): a seat reminder before sealing; summons say what the House added; hover lights the turn order
- Josh: "before sealing, maybe a reminder to check there are enough scions to deploy on the mission". The view gives each House `seatShare`: its fair share of the seats on the card it voted for (else the card leading the vote), the Scions it could field and how many are on the Sortie. Sealing with fewer able Scions than that share asks first, as idle Scions already do ("Your House can expect 4 seats on the expedition, but only 2 Scions can take one (3 are going on the Sortie)."). Reading: the share is an estimate; the muster still shares seats by who can fill them.
- Josh: "I'm not sure beastmaster and hive-touched are affecting summons?" They were (tested: a Bone Hound 41 HP to 47, and a second hound), from the summoner's birth House. The summon event now carries `boost`, and the log reads "calls Bone Hound and Bone Hound (from their House: 1 more, +15% HP)".
- Josh: "on hovering over an enemy to target them, highlight the corresponding enemy in the turn order". The unit under the pointer, on the field or in a side panel, is lit in the turn-order strip (`.is-hovered`).

## 2026-12-06 (implementation, 11q): Encore holds a fourth song
- Found while answering Josh's question about song layers: Encore, the Minstrel's mastery ("a fourth song layer"), had no rule behind it. Reading, told to Josh: with Encore, a different song of a layer already playing joins it in a fourth slot while that slot is free, rather than replacing it (no Heartstring, since nothing is replaced). Played again, it is sung afresh, never stacked. With the slot taken, a new song of a layer replaces that layer's own song as usual. It ends with the others (Silence, Deaf, Down). Finale still asks for all three layers. SPEC §12.

## 2026-12-06 (Josh, 11p): plots limit building; Scions clear ground for more
- Josh: "Scions should be able to clear the occupied squares in house layouts (such as trees) in order to get more slots to build on, but it just takes their time for the year". Asked whether plots should limit building at all (until now the map just added rows); Josh chose "Plots limit it; clear scenery for more".
- The Seat layouts moved into content (`seats.json` `layout`) so the rules can count them (`plots.ts`). A House holds its layout's 8 plots plus the cells it has cleared (`House.cleared`, public on the map). A new building needs a free plot ("Every plot is taken. Set a Scion to clear ground in your district for another."); upgrades and buildings already standing are untouched, so an older campaign with more than 8 keeps them.
- The `clear` assignment (Scions and the Retired, not recruits) names a cell of trees, fields, graves or rocks; one person to a cell. At the Reckoning the cell becomes a plot (after the Seat's own, in the order cleared) and the person's assignment ends. On the Town Map the House's own clearable scenery is a drop target, and its header reads "7 of 8 plots". A bot out of plots with more to build sets one Scion (not one kept for the expedition) to clearing. SPEC §8.4.

## 2026-12-06 (Josh, 11o): Mana Font costs 1 passive point; nothing moves under a battle
- Josh: "make mana font 1 passive point and wellspring 2 points". Mana Font (Magus, MP +2 per 100 ticks) now costs 1 point; Wellspring (Soothsayer, MP +5) already cost 2.
- Josh: "little bit of frame loss in sortie battles". A Sortie's battle plays over the Town Map, whose torn crown kept some seventy SVG animations running behind the fight (profiled: the browser's own work fell from about 1.9 s to 0.9 s per 12 s of battle once they stopped). While a battle is open, every animation outside it is paused (`.sp.is-battling`); they resume when it closes.
- Josh: "how do the layers work for minstrel? If some songs are only eligible for layer 1 2 or 3 then should say so." Each song's text now opens with its layer ("Melody song: …", "Harmony song: …", "Chorus song: …"), wherever abilities are listed.

## 2026-12-06 (Josh, 11n): a Gold Mine
- Josh: "maybe 'gold mine' building". The Gold Mine is a producer of Gold: +8, +14, +20 Gold a Year by level (`town.produceGold`), +4 for its worker as at any producer, tithed to the Commons like the House's other Gold. It costs as an expensive building (L1 30 Timber, 10 Stone, 40 Gold), so it pays for itself in about five Years and takes a plot. Its Year order, Chase the deep vein, turns 15 Timber and 10 Grain into 12 Gold. The Vault's interest is now on the Gold held before the Reckoning's income, so the Mine's Gold is not counted twice. Bots build it after the Jeweler. SPEC §8.4.

## 2026-12-06 (Josh, 11m): Forge orders pick a category; a Jeweler makes accessories for Essence
- Josh: "When making items at the forge, let people select a general category (weapon type, class of armor (light med heavy), etc). Also maybe a jeweler shop to make accessories, maybe it costs essence to make them."
- A building's `picks` list what its item orders can be pointed at: an item base's id, type or armor class (`inCategory`). The order card has a Make drop-down; Any rolls among the building's picks. The Forge's: the ten weapon types, Shield, and Light, Medium and Heavy armor (the slot is rolled). Unpicked, the Forge no longer makes accessories.
- The **Jeweler** (standard cost) makes a ring, amulet, charm or instrument: Common for 4 Essence and 10 Gold, Fine for 8 Essence and 20 Gold at L2, a Masterwork for 8 Essence and 1 Moonsilver at L3. Readings: Gold beside the Essence, since Essence alone would be scarce early (2 to start, the Shrine's 2 a Year); Moonsilver for the rare material. Forge-Born's crafting discount covers it. Bots build it after the Workshop. SPEC §8.4.

## 2026-12-06 (Josh, 11l): bosses push back against big parties
- Josh: "Sahagin chief 2x4 party mission was really a bit too weak btw, he needed reinforcements. Also when they have a lot of scions they should be doing a goodly amount of AOE attacks to apply pressure or they will just get action economy'd into oblivion. At least statuses and stuff doesn't have to just be pumping aoe damage".
- Against more than 4 Scions a boss has +25% HP and brings 1.5× each group of its adds, rounded (the Chief: 5 warriors and 2 sirens). When it is down to one add it calls its opening adds once more, once per fight. Every second turn the boss and its adds reach first for an area ability that can go now, the ones with statuses first, aimed at the densest row (rows, lines, bands) or cluster (the rest); otherwise they follow their own lists. Regular encounters already scale with the party (§14.4), so this is bosses only. SPEC §14.6.
- Bot sims, 8 baseline Scions at level 3 against the early bosses at level 2 (20 seeds each): before, the party won every fight with about 65% HP left. Now it still beats the Pale Sire, Wight King and Blight Cap 18–20 times in 20 with about 40% HP left, but the Chief and the Rime Queen win 17–18 times in 20: their adds are ranged casters (sirens, ice), and two of them hurt. Four bot Scions lose most of these fights either way, since bots without tactics lose by design, so people commanding should find the Chief hard but fair. Knobs: `TUNING.enemies.bosses.bigParty` (`over` 4, `addsMult` 1.5, `hpPct` 25, `areaEvery` 2).

## 2026-12-06 (Josh, 11k): the combo bar says what each finisher needs
- Josh: "for pugilist it should show you what you need to do for finishers somehow (or what finisher you'd get if you locked in a current combo)". Under each finisher the bar says what the chain still needs ("Needs kick, then jab", "2 more different moves") or "Ready: add it to finish", and a ready finisher glows. A line above the moves says what the chain earns now ("This chain earns Dragon Kick: add it to finish, or strike now without one"), or that striking now lands the moves with no finisher. Reading: a finisher is still a move you add last, as SPEC §12.2 has it; striking never adds one by itself.

## 2026-12-06 (Josh, 11j): the town map shows everything the Commons holds
- Josh: "some resources are tithed but don't appear in the commons pool? Or is that just more like an upkeep thing". Every tithe (a tenth of each income, at the Reckoning) does go into the Commons; the town map's Commons line showed only its Gold and Grain. It now lists every material it holds; the Commons tab already did.

## 2026-12-06 (Josh, 11i): the Rift Observatory shows each card's boss
- Josh: "watchtower building should also let you scout the boss of a particular expedition and maybe some stuff he likes to use so you can prep better", then chose the Rift Observatory for it (decision card, over a Watchtower Year order or both). Once the Commons builds the Observatory, the boss at the end of every card the Rift Gate offers is fixed when the Gate opens, and every House sees on each card the boss's name, its abilities, the elements it strikes in, the ailments it lays, its weaknesses, resistances and immunities, and its bestiary pattern and weakness lines (`scout.ts`). The chosen card then ends at that boss. Before the Observatory stands nothing is shown, and the fixed bosses stay out of `view`.

## 2026-12-06 (Josh, 11h): a piece never rolls a property beside its opposite
- Josh, of a Masterwork Helm with Warded: Wind and Exposed: Wind: "items shouldn't have conflicting stuff like this". Two properties clash when they are the same, share a group, or pull one number opposite ways (one raises a mod the other lowers); rolling and an event's added property both skip a clash. Today that keeps each Warded element apart from its Exposed twin and Warded: Holy from the Holy curse. Pieces already in a save keep what they have.

## 2026-12-06 (Josh, 11g): every blow's damage varies a little
- Josh: "Change damage rolls to have some small variance, maybe -+ 10% for a standard weapon, could do somewhat more variance with certain weapon types, nothing too crazy". Each blow's damage is multiplied by a whole-percent roll within **±10%**, or **±15%** for axes, maces and crossbows (`tuning.combat.variance`), after every other multiplier and before armor. Spells and natural attacks take the base ±10%. The item sheet names each weapon's spread, and More stats' Attack says the number shown is the average.

## 2026-12-06 (implementation, 11f): every Year order audited
- Josh: "Is 'Axes by Torchlight' and 'Work Through the Dawn' orders functioning? Audit all of these to see they actually work". All 20 orders were given in a test and each does what its card says: the four night shifts (Farm, Lumber Camp, Quarry, Mine) pay 10 Gold for +10 of their resource at once, the Forge spends Wyrmbone for a Masterwork, the Vigil lowers Doom and lifts the four lowest Sanities, Surgery mends the oldest Moderate injury, and so on. A new test fails if any order ever changes nothing beyond its price.
- What made them look broken: once given, an order only greyed its button, with the reason in a tooltip. The card now says "Given this Year", and an order that can't be given says why beside its button. Readings: Surgery's, the Vigil's and the Crypt's Sanity were always a share of the Scion's Sanity, as every event's is; their text now says "Sanity +10%" rather than "+10".

## 2026-12-06 (implementation, 11e): a battle click always lands or says why not
- Josh: "Sometimes there is a weird desync when choosing commands in combat, where clicking on the guy doesn't cause the move to occur". Three causes found and fixed. (1) A Scion's sprite stands 1.6× taller than its cell, so the combatant a row down covered the head of the one above; while aiming, a click there fell on someone who couldn't be chosen and did nothing. Now a combatant who can't be chosen lets the click through to the one beneath. (2) After a command was sent, the same turn was offered again until the server answered, so a slow answer read as a dropped click and a second click could land on the next Scion's turn. Now the bar stays down ("The command is given…") until the turn changes, a refusal comes, or 4 s pass (`SEND_WAIT_MS`). (3) The server's refusals were shown only on the town screen, under the battle; the battle now shows the reason where the command bar stands for 5 s.

## 2026-12-06 (Josh, 11d): each weapon kind has its own edge
- Josh: "sword is counter chance, spear is longer reach, axe has higher crit chance, knives cost slightly less CT to perform actions, knuckles build more TP, staves improve spells". Swords and greatswords now lend **+10% counter**; spears lose theirs (10a) and keep their reach and accuracy 85. Axes and greataxes crit **12%** (were 8), the highest of any melee weapon. Knives take **10% off the CT** of every ability their wielder uses (weapon `actionCtPct: -10`; Attack 90 CT, spells, songs and satchel items too, not Wait, Defend or a move) and give up their +5 TP per hit and some crit (12 to 8) to knuckles and claws, which now gain **+5 TP per hit**. Staves already gave +10% spell damage and +10% max MP; unchanged. Maces keep armor pierce and the Stun on a crit. The item sheet names each edge. Reading: only the main-hand weapon's edge counts, as with every weapon property.

## 2026-12-06 (implementation, 11c): trait clauses that change a battle take hold
- From the trait audit (Josh: "check all those sorts of things, like that traits actually do stuff"). Scion traits: Clumsy doubles what the off hand falls short of 100% (50% becomes 0, so no off-hand strike; with Ambidextrous 80% becomes 60%); Bleeder's timed Bleed lasts twice as long; Berserker +20% physical damage under 30% HP; Steady gives attackers no bonus while they charge; Cruel's Sanity damage +25%; Grafted's regrown arm takes only shrug results (boons still land); Beautiful is 50% likelier to be picked by column-weighted targeting.
- House traits: Duelists +5% counter with a one-hand weapon; Steady Hands +3% crit with knives and ranged weapons; Tinkerer's Blood starts a Tinkerer with one Component, the one its recipes want most; Dicers rethrow one bad Cast Lots (4 or lower) a battle; Beastmasters' summons +15% HP and Forms last 20% longer; Hive-Touched summon one more each cast; Brittle Bones −1 step on arms and legs rolls; Light Sleepers act first when ambushed; Drunkards −10 accuracy for the first 200 ticks; Moon-Cursed Scions all know the Werewolf Form; Fae Changelings cannot wear heavy armor.
- Readings: there is no darkness in battle, so Night-Eyed's "no accuracy penalty in darkness" means Blind costs them no accuracy. Grave-Touched's "no natural HP regeneration" means a Camp's rest mends none of their HP (draughts and spells still do). Iron Lungs' Gas is the Poison gas hazards inflict, which its Poison resist already covers. Clumsy's dropped thrown weapon waits: thrown off-hand weapons do not act in battle yet.

## 2026-12-05 (Josh, 11b): an ailment's harm is named, and sounds like itself
- Josh: bleed "says 'suffers 1 teeth' should be '1 bleed' probably, also has 'sword slash' sound fx". Poison, Burn and Bleed each hurt on their own line ("suffers 3 Bleed"), with the ailment's mark in the log, no slash drawn, and their own sound: wet flesh for Bleed, the debuff sting for Poison, fire for Burn.

## 2026-12-05 (Josh, 11a): knuckles and claws count as bare hands for Pugilists
- Josh: "claw/knuckle type weapons to provide scaling for pugilists ... but they also have that passive so don't invalidate that". Knuckles already existed (the Pugilist's starter, half a sword's power, scaling with item level and quality) but drew nothing and Iron Fists ignored them. Now Counterpunch counts them, and Iron Fists adds half its bare-hand power (the Scion's level) to their power; bare hands keep level × 2. New base: Claws, a knuckle weapon aimed at arms and head that can Bleed on a crit, for Pugilists and Alterers. Both are drawn as gauntlets in the weapon's metal (the generator has no knuckle layer).

## 2026-12-05 (Josh, 10z): Houses choose their Scions' parties on a 2×4 card, and each party packs its own satchel
- Josh: "For 'two parties of four' expeditions, we need to be able to assign our scions to the proper parties" and "unique satchels probably for each party as well". At fielding a House puts each Scion in the first party or the second; no party takes more than four, counting the Houses that fielded before. Bots place theirs where there is more room. Anyone not placed (an older client) is dealt to the smaller party as before, and picks that would leave a party empty are dealt afresh. The Leader's party still walks first, so the numbering can flip at departure.
- Each party has a satchel of the full 12 slots; a House's share is its Scions in that party out of four. A party uses only its own satchel until the two meet, then both are one. A party that turns back carries its satchel home; a party that falls loses it.

## 2026-12-05 (implementation, 10y): Forge-Born's crafting discount takes hold
- Josh asked whether Forge-Born's discount applies to "Craft a Common piece" and shows on the order. It did neither: `craftPct` was never read. It now takes 15% off every Year order that makes gear or consumables (the Forge's and the Workshop's), each material rounded, never below 1. The Construction tab's orders show the price the House pays, with the list price after it ("was ...") when they differ. Every other House trait and Seat economy key was checked and is read somewhere.

## 2026-12-05 (Josh, 10x): the off hand follows weapon skills; two weapons drawn
- Josh: "dual wield should apply to things like heavy blow, applying both the hit penalty and but granting the extra hit." A dual wielder's off hand now follows any weapon skill aimed at one foe, as it follows the Attack: one blow per skill, at the off hand's share of the skill's power (50%, 80% with Dual Wield Mastery or Ambidextrous), with the off weapon's own accuracy and properties and the skill's crit, aim and effects. Reading: the "hit penalty" is the off hand's reduced power; spells, area skills (Cleave, Sweep), base-damage skills and shared-out blows (Hundred Fists) are left alone, and a multi-hit skill gets one off-hand blow, not one per hit.
- Josh: "Can you add a second weapon when dual wielding to the sprite?" A weapon in the off hand is drawn too: mirrored into the other hand in the portrait, and in the side view a little lower and forward of the main one, behind the body and a shade darker, as the far hand. It moves with the main hand's swings; the LPC set has no separate off-hand animation.

## 2026-12-05 (Josh, 10w): Wards bring their birth House's yearly yields
- Josh: "exchanging wards with traits like Deep Delvers should provide the house with the +4 iron per year, but not with the 'start with 10 iron' ... It should only apply once though, no matter how many deep delver scions you have. Same for all the passive resource income traits." At the Reckoning a House gains the `yield.*` of every trait its Wards' birth Houses hold (Deep Delvers, Forge-Born, Stonecutters, Keepers of the Vigil…), tithed like other income. Only the yield crosses over: no starting stores, mods or other effects.
- Each trait counts once, however many Wards carry it or from however many Houses. Reading: a trait the host House has itself already yields, so a Ward with it adds nothing more ("only once, no matter how many Deep Delver Scions you have"). Lost Wards bring nothing. The stores' hover lists it as "Your Wards' Deep Delvers".

## 2026-12-04 (Josh, 10v): Breath's ward waits for its blow
- Josh: "Breath should probably block the next instance of one of those effects and just persist until it occurs or its kinda low value." Breath now leaves a Breath status for the rest of the battle that turns away the next Stun or Knockdown (and Fear or Confusion with Second Breath), whenever it comes, and is spent on it. Casting it again only renews the one ward; it does not stack. This replaces 10u's "until their next turn".

## 2026-12-04 (implementation, 10u): Breath wards; income beside the stores; deal notices; a quieter turn sound; one battle layout
- Josh: "Is it even possible to use breath to cure stun and knockdown on yourself if you're stunned or knocked down?" It was not: Stun and Knockdown take the turn, so Breath never reached them on its user. Breath (`ward: true`) now also wards its cures until the Pugilist's next turn: Stun and Knockdown cannot take them, and with Second Breath neither can Fear or Confusion. The ward is a `turn.immune.<status>` mod, cleared as their turn begins.
- Josh: "Resources income should show income in parentheses like Gold 42 (+8) ... as well as a detailed breakdown of the sources when hovering." Each store shows its net change at the next Reckoning, and its hover lists every line: producers and their workers (idle recruits included, as the Reckoning sets them to work), the Shrine, Vault interest, the House's income and traits, the Great Market, the Commons' tithe, upkeep by who eats, Debt repayment, stores lost to a Seat's flaw, a hosted project's perk, the Changed's upkeep. `ledger.ts` reads the same numbers the Reckoning does; a test holds them equal. The Mine's rare finds are luck and not shown. A net loss never shows as more than is held.
- Josh: "When a deal is proposed, it should give you a notification." A deal put to you lands in a notice in the corner with a page's rustle, with Accept, Decline and Later (sets it aside); the Houses and Deals tabs count the deals waiting on you. Not shown over a battle.
- Josh: the turn chime "more like a slight boom ... dark fantasy sounding", "a toggle ... per player". The bells are now a short low boom (a sinking 98 to 49 Hz tone over a muffled thud, under a second), and a Turn chime switch beside Sound effects turns it off, kept in each player's browser.
- Josh: "In combat log The Ancient Tree King is just truncated to The during TP gain messages." TP lines shorten only Scions to their first names; foes keep their whole name.
- Josh: "Combat screen size is kind of adjusting depending on what is rendering / who's turn it is." The battle screen keeps the scrollbar's room always, sizes its side columns by the window rather than their cards, keeps the headline one height on every turn (your turn changes its colours only; long lines end in an ellipsis), and holds the turn order strip's place when there is none.
- Josh: "The Ancient Tree King missed a billion times in a row, did something change with enemy attack accuracy?" Nothing changed. Measured over six fights against the level 2 Tree King, its blows landed 74% of the time (its roots' 59%), as before; a run of misses is the dice, or a Scion with high Guile or evasion.

## 2026-12-04 (implementation, 10t): an expedition event's choices show their [tags]
- Josh: "maybe include [tags] on events, since certain traits etc. interact with them, would be cool to know which ones are being influenced." Under each choice of a party vote, its rule shows as tags in the order it looks: [Brave] [Might] for "the Brave one, else the strongest". Traits, Jobs, Tarot, stats, gear, Changed, injured and the rest each get one; the vote, the Leader and chance get none. The tag that takes hold now, because someone in the party fits it, is lit gold. The view carries `held` (which alternative holds, `heldBy` in events.ts) beside `ahead`. Its hover says whether nobody fits a tag or it is only a fallback.
- Reading: "events" here means expedition events, the ones whose rules read traits. Town events pick by House and by champion stat, and are left as they are.

## 2026-12-04 (implementation, 10s): affinity's damage in its tooltip; default formations from the middle
- Josh: "if elemental affinity increases damage of that element, it should show that in a tooltip." The affinity chips (Roster, Readying) and the battle card's Affinity line now say both halves: "+50: takes 50% less Fire damage, deals 15% more" (the bonus from `affinityOffense`; negative affinity adds nothing to damage dealt, as the rule has it).
- Josh: "default formations should utilize the middle of the deployment area, instead of skewing towards the top, since enemies default towards the middle... you can move up and down vs telegraphed attacks." A Scion with no post now stands in their Job's column at the free row nearest the middle (3, 4, 2, 5, 1, 6, 0, 7), not the first free row from the top. Posts set by hand are untouched.

## 2026-12-04 (implementation, 10r): gambits for the rest of a battle can be called off, and stop at a telegraph
- Josh: "'Cancel' gambits that have been set in your normal expedition combats, locks out of movement (not rift battles), or maybe 'pause gambit on telegraph attack'." Both. "Gambits: the rest of the battle" on the command bar no longer hands the whole fight over in one move, which settled it at once and left nothing to cancel. It now hands each of that seat's turns to the gambits as it comes up, after a short beat (`PILOT_MS`, 700 ms), while a bar reads "The gambits command your Scions" with a Take command button that works at any point, playback included. When a foe begins a telegraphed wind-up (or one a Commune has read), the gambits stop and the next turn waits on the player with a note saying why; the button hands it back to them again.
- Reading: the in-battle button is what Josh means; "Let the gambits fight the rest" on a hidden battle still hands the whole fight over, since nobody is watching it. A battle with the Battles option on gambits fights itself as before, and bots and absent players are unchanged.

## 2026-12-04 (implementation, 10q): a choice under the pointer shows the turn order it leaves
- Josh: "Hovering a spell should show where it will end up in turn order." Each ability, and Defend, carries the forecast as it would stand after it: the Scion's CT spent at that ability's cost (a song's, a weapon's Attack, Quickened halving), and a charged spell's landing as its own C entry. Hovering or focusing the button swaps the turn order strip for that forecast ("After"), the Scion's own later places ringed in dashed gold; leaving it restores the plain one.
- The plain strip read the acting Scion twice (they still hold their CT until they act). It now forecasts as if they Attack, the commonest choice, so they appear once now and again where an Attack would put them.

## 2026-12-04 (implementation, 10p): Job on the party lists, a Scion's whole card in battle
- Josh: "Job Icons / Names in party overview on expeditions." Each Scion in the expedition map's party list shows their Job's icon and name beside their level; the battle screen's party cards show both under the name.
- Josh: "Need full character cards for clicking on a unit in combat as a popup." Clicking a Scion in battle now opens their card as the Roster draws it: portrait, Job and House, the Tarot and every trait with its text, injuries with the Year each heals, worn gear by slot, chosen passives, and More stats (folded) for your own Scions. Creatures keep the short sheet: their ways, and what a Commune read.

## 2026-12-04 (implementation, 10o): gambits read a body part's armor
- Josh: "Gambit targeting condition for body part durability." Only Scions have hit locations (§14.1: enemies have none), so these are about your own side. New Whens: an ally's armor nearly broken somewhere, or at the Head, Body, Arms or Legs (under 30% of that place's Durability), and their own armor nearly broken somewhere. New Targets: the ally with the most worn armor anywhere, or at the Head, Body, Arms or Legs, for Durability mends (Soothsayer, Grit) and guarding moves. Conditions take any share (`ally.arms<0.5`) for content.

## 2026-12-04 (implementation, 10n): foes face the party
- Josh: "Put 'The Ancient Tree King' so he's facing right towards the party (and in general this should be the case, enemy models should face right towards the party)." The Mega Pack draws most monsters facing left, away from a party on the right. The manifest's `flip` now mirrors every sprite except the 20 the pack draws facing right (hellhound, basilisk, boar, rhino, mammoth, werewolf, giant rat, hippo, banshee, dark wizard, vampire, kunoichi, whip commander, clockwork bat, weigher, demon recruit, trident demon, fire divine beast, flame beastman, flare armor) and the warped clock (its numerals). `flip` is applied where the sprite is drawn, not at cut time, and a summon on the party's side faces the other way. Front-facing pictures are mirrored too, which changes nothing that matters. If any still face away, a note in the Bestiary ("flip") fixes it.

## 2026-12-04 (implementation, 10m): Josh's 2026-12-04 list, first fixes
- "Hymn of Iron: Tooltip is weird": a song on a unit showed as "Hymn Of Iron: A blessing on it." Reading: that status tooltip (on the field and the unit sheet) is the one meant. A status an ability leaves now goes by the ability's own name and says what it does ("A song: Allies take 15% less physical damage.").
- "Popup text in combat should linger a bit longer": the numbers hold, readable, for about 1.3 s after landing (fade by 1.7 s, was 0.9 s), and a turn holds that long after its last blow.
- "The Restyle button should be near the top": it sits under the Scion's name, beside the portrait, so the sprite stays in view while restyling.
- "trait text squished": a trait's text drops under its name on a narrow card instead of squeezing beside it.

## 2026-12-02 (implementation, 10l): a move after the action
- Josh: "There should be some mechanism for allowing you to 'move' after performing an action, instead of only being allowed to move before performing an action." SPEC §10.4 already says the Move comes "before or after the action"; the build had only before. Now a commanded Scion who acts without having moved keeps the turn: the command bar offers Move (which ends the turn where they land) or End the turn. Readings: Wait, Defend and a charged ability end the turn at once, as their own rules say; a Scion with nowhere to move ends the turn on acting; a trap on the cell they step to after acting springs as the turn ends. Gambits (bots, Sorties, auto battles) still only move before acting; teaching them to step back after a blow is a later change.

## 2026-12-02 (implementation, 10k): the prologue plays at founding
- Josh: "Did the 'intro cutscene' get cut on vibe pulse?" It had: the prologue played only before the standalone host's New campaign menu, and Vibe Pulse's lobby stands in for that menu. The game's own screen now plays it as a campaign opens on founding, inside the play area, once per page; the standalone host still plays it before its menu, and its founding screen does not play it again. The screen's turn announcer for screen readers stays on the page under the prologue. Reading: a player who reloads during founding sees it again (it skips with one click); one who joins after founding never does.

## 2026-12-02 (implementation, 10j): artifacts score Relics
- Josh, on the decision card "Which score category should artifacts count toward?": **Relics**. The nine artifacts that scored Lore (the Idols' relics, the Gatebreaker's Horn, Mother's Cord, the Village God's Eye) now score Relics, at the same points. The few artifacts made to score another category keep it: the Crown and the Iron Saint's Crown (Lineage), the Foundation Stone's Heart (Holdings) and the Twelfth House Signet (Intrigue). Lore keeps discoveries and bestiary entries.

## 2026-12-02 (implementation, 10i): more consumables, and the dice on every outcome
- **More consumables** (Josh: "More consumables (mp restore, other things)"). Ether and Mana Crystal already restored MP but were sold only at a Shrine or the Curio Dealer, so most Houses never saw them early. Now: **Sage Tea** (MP +15%, 7 Gold, Apothecary 1 and Farm 1), Ether also at the Apothecary from stock tier 2, **Hearth Broth** (15% HP to a 3×3 of allies), **Smoke Pot** (a 3×3 of foes, 40% each to Blind for 200 ticks, before resist), **Holy Water** (holy 0.8× in a 3×3 by Acuity, ×2 on the undead) and **Ironbark Tonic** (Protect for 300 ticks). All use effects the satchel already had; prices and shops are first pass.
- **The dice on every outcome** (Josh: "Dice rolls for town and expedition events, so you know whether an outcome is good or not"). Each town and expedition outcome drawn from a table of more than one now opens its account with the roll and where it fell: "The dice: 37 of 100. 20% would have gone better, 40% worse." or "The best that could fall". A champion's test shows its odds and roll too ("Bob's test: 55% to pass; the dice came up 31 of 100"). Reading: "better" and "worse" are a rough count of boons less banes for those the outcome falls on (`luck.ts`); what a town outcome does to a House named as its target counts nothing. A House's own event shows its dice only to that House, like the rest of its account. Fortune Favors, when it tips the outcome, says "Fortune chose it" in place of a roll.

## 2026-12-02 (implementation, 10h): Equip passives
- Josh: "Equip Sword/Axe/Dagger etc etc and Equip Heavy / Equip Light / Equip Medium armor passives for purchase depending on class". Each base Job now teaches passives that open its own gear to every Job while equipped, priced and costed like a plain bonus:
  - Soldier: Equip Axes (100 JP, 1 pt), Equip Heavy Armor (200 JP, 2 pt).
  - Knight: Equip Swords, Equip Spears (100 JP, 1 pt each), Equip Shields (150 JP, 1 pt).
  - Magus: Equip Staves. Soothsayer: Equip Maces, Equip Medium Armor. Vagabond: Equip Bows. Pugilist: Equip Knuckles. Minstrel: Equip Knives. Gambler: Equip Crossbows (100 JP, 1 pt each).
- Reading: a Job teaches what it is known for, and there is no Equip Light Armor since every Job wears light. A weapon passive opens both one- and two-handed weapons of the type. Taking the passive off sends what it opened back to the stash, as changing Jobs does. The bots leave Equip passives alone.

## 2026-12-02 (implementation, 10g): instruments worn, and two cheap defend passives
- **Instruments are accessories** (Josh: "Make Instruments an Accessory, so minstrels can use bows/knives/crossbows or whatever they normally use"). A Minstrel now wields knives, bows or crossbows and starts with a bow (they stand in the Back) and a Lute in an accessory slot. Reading: since songs never needed an instrument, a worn instrument now lifts the songs its wearer plays by **20%** (`items.instrumentSongPct`, first pass), and Crushed fingers or a mangled hand (which already said "cannot play instruments") take that lift away. The named instruments keep their properties (Holy and Dark edges, Dreadful, Surging and the rest) through a new `instrument` property kind; those act on the wearer's weapon blows as on any gear. An old save's Minstrel still holding a Lute in the main hand fights bare-handed until it is moved to an accessory slot; its song lift still counts.
- **Quiet Mind** (Magus, 50 JP, 1 point): Defending restores 5% of max MP. **Hold Fast** (Soldier, 50 JP, 1 point): Defending restores 5% of max HP. Josh asked for "a cheap passive that restores a little mp on defend (50 jp or so, probably magus?)" and the same for HP on a Soldier; the names are mine and can change. The passive price floor in the content schema drops from 100 to 50 JP for them.

## 2026-12-02 (implementation, 10f): reach by rank, spears, affinity and ailments
- **Melee reaches three ranks** (Josh: "back row on allied side should be able to target front row on enemy side, like basically 3 square 'range' in terms of the ranks, except ranged attacks which are any range of course (penalized in front row)"). From Back a sword now reaches the enemy's Front rank; Middle still reaches E1–E2, Front every column; a reach weapon one rank further. The front-most foe of a row still stands in the way, and ranged reach is unchanged (bows −10% from Front). Reading: melee from Back takes **−20%** (first pass, `combat.backMelee`), so it is a fallback and not better than the Middle's −10%. A spear from Back now reaches E1–E2 rather than every column; the Reaching property lifts the Middle and Back penalties alike.
- **Hovering an ability aimed at one foe lights every cell it can reach**, before it is clicked (Josh: "Highlight targetable areas").
- **Spears**: counter **+10%** and accuracy **85** (swords 90), as a weapon `counter` in the item data, shown on the item sheet (Josh: "spears should have a counter bonus, but less accurate than swords baseline").
- **Affinity strikes as well as wards** (Josh: "Elemental affinity should provide some bonuses to inflicting that damage type as well as resisting it"): an attacker's positive affinity in the element it strikes with adds **0.3% damage per point** (+50 affinity: +15%; `combat.affinityOffense`, first pass). A negative affinity takes nothing off. Creatures with an element's affinity strike harder in it too.
- **Ailment chances scale with a stat** (Josh: "blind chance should be base amount and influenced by some stat vs their resistances"): an ability's chance under 100% gains **half the user's Sagacity** for a spell or **half their Guile** otherwise (`combat.ailmentPotency`, first pass), then the target's resist applies as before. Creatures have no such stats, so theirs are as written. Dusk Needle's Blind is now **35%** base. The command panel gives each ailment's chance before the foe's resist ("Blind 41% before their resist").

## 2026-12-02 (implementation, 10e): the town reads more plainly
- **Spending JP in any Job held before** (Josh: "Spend JP on job that is not currently main job"): abilities are bought with a Job's own JP from any Job the Scion has held, not only the primary one. JP is still earned only in the primary Job (SPEC §12.1); the change is in where it can be spent. A Job never taken has no JP, so it still has to be taken first.
- **JP earned in each Job** shows on its icon and above its abilities ("70 JP to spend of 120 earned"), and a locked advanced Job says how far along each prerequisite is ("400 JP earned as a Soldier (120 so far)"). Reading: the prerequisites count JP earned, not JP spent, so the number shown is the earned total; Josh asked for "JP spent", and earned is the number that tells him whether he qualifies.
- **More stats**: a fourth page in Readying lists the numbers a battle starts the Scion from: max HP, MP and Sanity, Speed, accuracy, spell accuracy, evasion, crit chance and how hard a crit lands, an Attack's damage plain and as a crit (and the off hand's), block, armor, counter, both resistances and Durability by place. They are built the way an expedition builds the Scion, the Commons and the House's offerings included; statuses, the rank stood in and the foe's own armor, evasion and affinity come on top. Shown only to the House that readies them, like the rest of Readying.
- **Hovers in town**: a Scion's chit on the Town Map tells their level and Job, stats, HP/MP/Sanity and each injury with the Year it heals after; each Commons store says what it is for.

## 2026-12-02 (implementation, 10d): more of a battle explained
- **Ailment rolls in the log**: an ailment whose landing was in doubt (under 100%, or the target resists it) leaves a line with its chance after resistance and whether it took ("Blind on the Skeleton: 28% chance, resisted"). A sure one says nothing new. These are new battle events (`roll`), kept only in the replay; the checkpoint never holds a fight.
- **A combatant's sheet**: clicking a combatant (or their card) opens their HP, MP, TP, Sanity, Durability by place, statuses with what each does, and for a Scion their Job, level, stats (with what makes each), traits, injuries and affinities. A creature shows its ways, each move with its text. What a Commune read is shown once read; a creature's weak point and affinities are never shown before.
- **Statuses in ability text** are set off in their color, with a hover saying what each does, in the battle's command panel and in the Readying ability lists.
- **Pugilist moves** say which combo each feeds (three Jabs a Flurry; two kicks and a Jab a Dragon Kick; two Grapples a Spine Breaker; any five for Hundred Fists).
- **Gambit targets** each say what they mean on hover ("The most battered: the foe whose armor is most worn at any one place").
- **How soon each party member acts** shows on their card ("Acts next", "Acts in 3"). Reading: the turn order rather than the raw CT count, since a replay keeps no CT and adding it would grow every turn's record; the order is what CT decides.

## 2026-12-02 (implementation, 10c): reading a battle
- **Warned attacks say what is coming**: hovering a striped cell gives the move's name and what it does ("Pile On: 90% damage to the front of every row; winds up first."). A creature's moves carry no text in the content, so it is read off their data (`moves.ts`); a Job's abilities use their own text. Log lines for a move used or begun carry the same hover.
- **Charging on the turn order**: a move being charged holds its place with a small glowing C, and its hover says whose move lands there.
- **TP in the log**: each turn ends with one line of who gained TP ("TP: Aldric +12, Mara +5"), read off the vitals, so nothing is added to a save.
- **Attack and Defend explain themselves**, with the numbers from tuning: Defend halves physical blows, eases injury rolls a step and costs 60 CT. Attack says how dual wielding works: on a plain Attack the off hand strikes the same foe at 50% power (80% with Dual Wield Mastery); skills use the main hand. The other plain commands carry a hover too.
- **A turn chime**: two soft bell tones when one of your Scions comes up to act in a fight you command, at the sound effects volume. Reading: synthesized, since BOOM's construction kits have no bell, and Josh's no-chimes ruling was for learning abilities.
- **Where a move lands**: a line move (Impale, Lance) lights the enemy row it runs along while it is under the pointer; a row, rank, band or burst aimed at one foe lights everything it covers while aiming.

## 2026-12-02 (implementation, 10b): what the town and the battle show, second batch
- **Weapon properties fit their weapon** (Josh: "2 handed weapons shouldn't be twinned, other trait sanity checks"). A property can now name the weapons it rolls on (`weapons`): Twinned only on one-handers, Returning only on thrown weapons, Reaching only on blades of melee reach, Riposting on anything but a ranged weapon. Items already made keep what they rolled. Twinned and Returning still wait on their effect.
- **Buildings say what they do**: hovering one gives its level's text, the upgrade under way, and what a Scion stationed there gains. The building's own title had been hiding the station text.
- **Pending works**: a building started this Year stands on its House's plots marked Pending; one being upgraded is marked Upgrading.
- **Long building names wrap** inside their plot ("Training Ground" no longer spills into the Keep).
- **Training vs. a Sortie** is spelled out in both hover texts: training is safe with a level cap; a Sortie pays more but can injure.
- **The ending waits** 2 seconds after the last blow lands before Victory or defeat comes up; Skip to the end and the End key still go straight there.
- **HP falls when the blow lands**: a struck unit keeps its HP, bar and marks until the hit's animation reaches it.
- **No shield unless one is carried**: a Soldier or Knight without a shield equipped is drawn without one. Reading: the off-hand weapon is not drawn yet; the sprite set has no left-hand weapon layers, so that waits on new cuts.

## 2026-12-02 (implementation, 10a): Josh's feedback, first batch
- Josh's playtest list (2026-12-02); the plan lives in the "Sovereign Pact feedback plan" doc. This batch:
- **Provoke** drew only monsters that pick by rank, about one move in five; the rest hunt the lowest HP, the weakest armor or Sanity and ignored it. Now any foe picking a single target goes for a Provoker 60% of the time (`TUNING.combat.provokePct`), whatever its rule. Rules that aim at a place (densest row, empty cell, a Part, the back rank) and ones that answer a status (Marked, Rooted, charging) are left alone.
- **Injury Years**: an injury was counted down by the Reckoning of the Year it was taken, so a "2 Years" injury lasted one Year after it. A lasting injury is now stored with one more Reckoning (`lastingInjury`), so it lasts the two Years after, and the roster says "heals after Year N". The save format is unchanged; injuries already taken keep their old count.
- **Promotions** have no limit a Year (`TUNING.promotion.unlimited`); each still costs 20 Gold (Josh: "20 gold is the cost anyway").
- **The Commons starts stocked**: 30 Gold, 15 grain, 10 timber, 10 stone, 5 iron, 2 Essence (first pass), so the early events and Crises have something to soften them with.
- **Bots build before they shop.** Watching the bots with a stocked Commons showed a long-standing fault: a bot bought gear and consumables first, then had too little Gold left over its reserve to build, some Years for a whole campaign (solo seed 14 built nothing). Building now comes right after the Crisis and the Rift Gate card.
- **Names and numbers**: Pickpocket the Reaper is Swindle the Reaper and costs 50 CT; Ward of Thorns costs 9 MP; the Soldier's Cleave (the line) is Impale and Sweep (the row) is Cleave, keeping their ids `cleave` and `sweep` so saves and gambits hold; Envenom says "weapon strikes"; the mandatory expeditions show as Fated Encounter.

## 2026-11-30 (implementation, Milestone 9i): no turn clock unless the host picks one
- Josh, setting up his House on Vibe Pulse: "constantly asking me 'are you there? We'll make a move for you'". Vibe Pulse gives a game with `timeoutMove` 30 seconds a turn at a Standard pace, and public tables start Standard. Founding a House or reading a settlement takes minutes.
- A table now starts Relaxed, with no turn clock, public or private (`startPace`). A host who picks Standard gives each turn 5 minutes, and Quick gives 2.5 (`TUNING.campaign.turnSeconds`). Someone who leaves still loses their seat to a bot, which Vibe Pulse handles apart from the clock.

## 2026-11-30 (implementation, Milestone 9h): the battle sky ships as a cut, not the whole picture
- Vibe Pulse's rule for Oryx Design Lab art is that nothing is served as it came: a game ships only cuts of it. The battle's ground strips were already cuts of the terrain sheet, but the sky was 32 Gothic's whole moonlit background, re-encoded. It is now only the band the battle shows of it, 800×340 from 30% down. On a wide screen the battle looks the same.

## 2026-11-29 (implementation, Milestone 9g): a campaign played alone has two Houses
- Vibe Pulse's Play solo and Start with bots fill a table only to the game's `fillTo`, or else to its fewest players, which for this game is one House alone. A House alone has nobody to trade with, vote against or suspect, so a table started alone fills to two Houses, the player's and one bot's, as the standalone page's New campaign already starts. It is `TUNING.campaign.soloHouses`. Friends who want more rivals add bots in the lobby, up to four Houses.
- The standalone page's New campaign showed the Battles choice wired to the Campaign length, so picking Gambits changed the length and the battles stayed under command. Each option now keeps its own choice.

## 2026-11-29 (implementation, Milestone 9f): what a real Vibe Pulse room showed
- Played in a local Vibe Pulse room with bots, the game needed three things the standalone page never asked of it:
  - **A turn announcer:** Vibe Pulse tells screen readers whose turn it is through a live line each game keeps, starting "Your turn". The game now keeps one, hidden from sight: "Your turn: <phase>." or "The other Houses are moving." The muster's own line reads "Your turn to pick (2 of 8): choose a volunteer, then their Job."
  - **Its palette on its own root:** the slate, oxblood and gilt came from the standalone page's root, which a Vibe Pulse room does not have, so they now sit on the game's `.sp` element. Vibe Pulse lets only its own pixel font be loaded, so in a room the game's lettering falls back to Georgia and a plain sans until its fonts are added there.
  - **Scions that always appear:** a browser asked for every layer of every Scion at once ran out of room and left some Scions blank. Their sheets are now built one at a time, a layer that fails to load is tried three times, and a finished sheet is kept as a small image file rather than a long text address.
- Nothing about play changed.

## 2026-11-29 (implementation, Milestone 9e): the look within Vibe Pulse's stylesheet rules
- Vibe Pulse's stylesheet tests hold every game to its look: no `image-rendering: pixelated` in a stylesheet, no hard offset shadows, no repeating-gradient stripes, and each reduced-motion rule written its way (scoped to `:root:not([data-motion="full"])` and mirrored under `:root[data-motion="reduce"]`, so the site's Motion setting wins over the device's).
- **Pixel art stays crisp:** the Scion sprites, the creatures' faces in the log and the battle ground set `imageRendering: "pixelated"` inline, as Vibe Pulse's own pixel sprites do (its canvas sprites turn smoothing off; its cover stage sets it inline). The item icons were already SVG with crisp edges.
- **Shadows:** every hard text and box shadow got a 1 px blur. It reads the same at this size.
- **Stripes:** the telegraphed cell is a red glow filling the whole cell (Josh: telegraphs mark the whole area) in place of red hatching; a channelled spell's ring glows instead of spinning rays; an unknown map node is dark grit with a dashed edge. The town map's paving, walls, fields and plots use the game's grit and slate textures and soft gradients in place of striped bands, and the water shimmers instead of scrolling ripples.
- The game's own Accessibility toggles (its `data-motion="reduced"`) are unchanged.

## 2026-11-29 (implementation, Milestone 9d): every sound through the mixer
- Vibe Pulse plays every sound through its one mixer, so the header's Sound control reaches every game, and its tests refuse a game that makes an `AudioContext` or an `<audio>` of its own. The battle's cues, the menus' sounds, the Minstrel's motifs and the music now go through `../../engine/audio`: Vibe Pulse's mixer once synced, and here a small stand-in with the same names (`src/client/engine/audio`, which the sync leaves behind, as it does `src/shared/*.ts`).
- What players hear is unchanged: a cue picks a random take with its pitch nudged ±5%, the music loops and crossfades over 1.5 s, and the game's own Music and Sound effects sliders still set their levels (under the site's Sound control on Vibe Pulse).

## 2026-11-29 (implementation, Milestone 9c): achievements, and the rules as the index's default export
- Vibe Pulse finds a game's rules as the default export of its `index.ts`, and it lists a game only with 6 to 12 achievements, easy, skill and rare, each checked on the last state of a finished match. `achievements.ts` has ten, first-pass names and all, for Josh to rename: The kingdom endures, Built to last, At the head of the march (easy); Sovereign, Old blood, Three masteries, The rift held, Know thy enemy (skill); Twenty Years and An empty Chronicle (rare). Their keys are kept once the game ships, since unlocks are stored by them; names and descriptions can change.
- No daily-challenge tasks for now: a campaign takes hours, and a game in preview is kept out of the daily challenge. They come with the game's listing, as short tasks that end a campaign early, if Josh wants it in the daily rotation.
- The copy of Vibe Pulse's `DailyTask` gains its `options` field, as Vibe Pulse's has.

## 2026-11-29 (implementation, Milestone 9b): client file names Vibe Pulse reserves
- Vibe Pulse finds a game's parts by file name in its folder: `sprites.ts` is an Oryx atlas manifest, `music.ts` the room's tracks and `credits.ts` the site's credit lines, and it owns `music.ts` and `credits.ts` itself. So the battle sprites' table is now `battleSprites.ts`, the music table `tracks.ts` and the credit lines `creditLines.ts`.
- `Music.tsx` and `Credits.tsx` became `MusicPlayer.tsx` and `CreditsScreen.tsx`: next to Vibe Pulse's `music.ts` and `credits.ts` they would clash on Windows, where file names ignore case.

## 2026-11-29 (implementation, Milestone 9a): the code made ready for the Vibe Pulse sync
- Josh chose to start the Vibe Pulse port so friends can play online ("Start the port", 2026-11-29). A trial copy into Vibe Pulse's tree showed what its checks refuse:
  - Vibe Pulse exports only a game's `index.ts` (`@vibepulse/shared/games/<id>`), so the client's tests can no longer reach into the rules' folders. The helpers they use come from `Testing` on the index (`testkit.ts`), and `createRng` from `@vibepulse/shared`.
  - Vibe Pulse type-checks the rules' tests with no DOM library, so they no longer use `structuredClone`, `TextEncoder` or `console`.
- With these, the trial copy passes Vibe Pulse's type check, lint and the game's own tests there. The asset paths in three client tests (`../../../../public/`) need a rewrite in the sync entry, since Vibe Pulse serves `client/public/`.

## 2026-11-11 (implementation, Milestone 8ei): the satchel as a grid of icons
- Josh: "it'd be cool if satchel had a grid that showed items with icons in it". Every consumable now has a 12×12 pixel icon drawn for this game (`client/games/sovereign-pact/itemIcons.ts`: twenty-two shapes, each item one of them in its own colour).
- Reading taken: on the expedition map the satchel shows all its slots, one item to a slot with alike kept together, and the empty slots dimmed. Pointing at a slot names the item and what it does beneath the grid. The muster's packing list and the "Use" buttons carry the icons too.

## 2026-11-11 (implementation, Milestone 8eh): a blow takes 55% of its damage from the location
- Josh: "maybe they should take like 55% of the damage, seems like my body parts are scaling up durability faster than i woulda thought". `combat.durabilityTakenPct` 35 → 55. Growth per level stays at 1.

## 2026-11-11 (implementation, Milestone 8eg): songs' notes and motifs, and the Siphon drawn
- Josh: "musical notes" animations hitting those a song reaches, "a couple" of notes played "unique for each song", and "siphon could use an animation".
- When a Minstrel starts a song, notes rise from them and a few fly to each hearer in the song's own colour; they rise round an ally and settle down onto a foe. Each of the twelve songs plays a two-to-four-note motif on a small synthesised voice (a plucked lute, a pipe, a low drone or a drum), in place of the blessing's cue. Colours and motifs live in `client/games/sovereign-pact/songs.ts`.
- Reading taken: only the moment a song starts is drawn and heard. A chorus's pulses every 50 ticks (Hearthsong's HP, Fountain's MP, Drumbeat's TP) still show only their numbers, so the field does not fill with notes on every tick.
- A Siphon's torn-away blessing is drawn: its sign is wrenched off the foe and pulled back to the attacker in violet wisps. The status event now names who tore it away (`by`), which is what the field reads.

## 2026-11-11 (implementation, Milestone 8ef): mending on the road between expedition events
- Josh: "between events on the expedition, should be able to heal up and use items probably". On the map between nodes, the Satchel can now open a healing item on one marching Scion: a Tonic, Strong Tonic or Vital Draught for HP, a Bone Salve or Whole Salve for Durability, an Ether or Mana Crystal for MP. It works as it would in battle (the same share of the maximum), and the item is spent.
- Reading taken: only single-target ally items whose whole effect is a restore (HP, Durability, MP or Sanity) count. Items with a random location, battle buffs and party-wide items stay battle-only. A Scion already full in what the item mends refuses it ("needs none"), so nothing is wasted by a misclick.
- Bots do not mend on the road yet; their Scions still use these items in battle.

## 2026-11-11 (implementation, Milestone 8ee): Durability grows a little, and a blow takes only a share of its damage from the location
- Josh: "there should probably be some body part durability growth alongside HP", then "the durability growth should be mild, but the amount of HP damage they deal to you shouldn't be dealt as 100% durability damage to the part, should be a fraction like 35%". This supersedes Q87 (no growth).
- `formulas.durabilityPerLevel` 0 → 1. `combat.durabilityTakenPct` is 35: a blow's hit location loses 35% of the HP damage (rounded, at least 1) instead of all of it. Locations break and roll injuries far less often from ordinary hits. HP at 0 still rolls.
- The simulator's win curve (Barrows Warband, soldier/knight/magus/soothsayer, 60 runs) hardly moves: L3 S3 65 → 68%, L5 S6 32 → 33%.
- Fix found on the way: an expedition event that killed the Leader crashed `halt()`. The command now passes on there as it does after a battle (`succeed`).

## 2026-11-11 (implementation, Milestone 8ed): a big party's cards in two columns
- Josh: "having to scroll down to see when you have a lot of scions is kinda annoying", then "could you do two rows and move the chars further towards the combat log?". With more than four in the party, the party's cards sit in two columns. The right-hand column widens to hold them, and the field draws in toward the log to make room. The cards keep their full size, so nothing gets harder to read.

## 2026-11-11 (implementation, Milestone 8ec): packing the satchel at the muster, the heater shield at rest, ability costs, the newest Scion last
- Josh: "when choosing your scions you should be able to fill your satchel with items for the expedition". The `field` move could already carry a `pack`, but nothing on screen offered it. The muster now lists every consumable the House holds that works away from town, with an amount for each. The House's share of slots grows with the Scions it fields (`packRoom`, §9.10). What goes unused comes home as before.
- Josh: "heater shield not appearing at all". In the generator, the heater shield rests behind the body when idle facing left, so only its rim showed. `tools/cut-scions.py` now gives a shield like that the walk's standing frame for its front layer at rest and drops the rim from its back layer. Only the two heater sheets changed.
- Josh: learning abilities should show their MP / TP cost. Each active in a Job's list now shows its cost ("15 MP", "20 TP", or "free").
- Josh: newly raised Scions should appear at the end of the Scions list. A promotion moves the person to the end of `people`, so the roster, Preparation and the muster all list them last.

## 2026-11-11 (implementation, Milestone 8eb): gifts to the Commons, and the Commons' help in a Crisis
- Josh: "you should be able to request the commons contribute during crises" and "donate resources to the commons". SPEC §8.1 already says the Commons' stock is spent only by vote and that Houses may give to it at will.
- A gift (Gold or any of the five materials) goes into the Commons' stock. It is public and final. It earns Renown by share, as a project pledge does: 1 per `TUNING.commons.renownPer` units, with odd units carried over to the next gift.
- Once a Crisis, any House may move that the Commons give. The move puts a yes/no vote to the Houses; solo, the move is the decision. A tie works as it does for any vote. It does not use up the House's one proposal of the Year. If the vote passes, the Commons gives what it holds of each needed resource, up to that resource's Need. The amount is public, shown on the Crisis card.
- Reading taken: the Commons only tops up what the Houses leave short. At the seal, the Commons gets its share of any excess back first; then the Houses' own excess goes back in proportion, as before. Houses' pledges stay private, so the Commons' gift never shows what anyone pledged.
- Josh: "you shouldn't be able to pledge more than is needed in a crisis". A House's Crisis pledge of a resource is capped at the Need, less what it has already pledged and less the Commons' gift. Other Houses' pledges are private, so they do not lower the cap, and the proportional refund at the seal still applies when the Houses together give more than the Need.
- Bots vote yes on the Commons' help and do not move it themselves yet. That joins the OPEN list of bot motions.

## 2026-11-11 (implementation, Milestone 8ea): the town's pages renamed and split
- Josh: "Your People" has Scions / Formation / Recruits; "Readying" is now "Preparation"; "Building" is now "Construction", with Your House and The Commons; "Market" is now "Commerce", with The Market and The Quartermaster.
- Reading taken: the Scions page also holds the Retired and the Lost, and Recruits shows only while the House has one. The Market holds the shops and sealed bids. The Quartermaster holds the supplies (consumables) and the stash of unworn gear to sell or put up for bids.
- The Commons page opens with what the Commons holds, Gold and each material, so its stock can be read at a glance.

## 2026-11-11 (implementation, Milestone 8dz): an injury's die keeps its secret; a wiped party's homecoming says who crawled home
- Josh: an injury roll made Aelfric "collapse with body: bruised deep while the dice model to roll was still up". Until the die is thrown, the target keeps the fall and status marks they had before the roll (HP still drops with the blow), and the log stops at the injury line. All of it shows once the die lands.
- The battle log was a turn ahead: it listed the turn about to play beside the one on screen. It now lists only turns that have played.
- Josh: "I just lost aelfric and engelram in a failed expedition, but they are still in my settlement." That is SPEC §9.9 working: in a wiped party each Scion has a 50% chance to be Lost, and the rest crawl home. The homecoming headline "None came home" said otherwise. It now reads "The party is overrun"; each survivor is marked "Crawled home", and each Lost Scion "Lost in the otherworld; a Rescue may yet find them".

## 2026-11-10 (implementation, Milestone 8dy): settlement sub-pages, faces to pick Scions by, each Scion's choice laid out

Josh: "it would make sense for the different settlement pages to have sub-pages" (Readying: Jobs and abilities, gear, gambits), "move the 'what became of the omens' page ... maybe it could be a subtab on another page like the houses (maybe deals could be a sub page of The Houses)", "choosing your scion in the readying page should have their face as well", and the each-Scion event picker ("For Aelfric") was "cramped and weird looking ... use color coding of names, faces".
- One `Tabs` component draws the town's tabs and the sub-pages inside them, each remembering the page last opened. Readying has **Jobs and abilities** (Jobs, secondary set, passives), **Gear** (the paper doll) and **Gambits**. **The Houses** has the Houses, **Deals** and **What came of the Omens** (Deals is no longer a town tab of its own). **Your people** has the **Roster** and the **Formation**. Of his two readings for the Omens, the sub-page under The Houses was taken: it keeps them out of the current tab and leaves the right-hand column to the Year's decisions.
- The Readying Scion tabs show each Scion's face.
- An each_scion event now shows your Scions in a row (face, name in their House's colour, "has chosen", "choosing" or "waits"), then the one choosing with a larger face, "What does Eva do?", and the choices as a list. A choice that opens "Each Scion" reads with their name instead ("Eva steps behind the curtain...").

## 2026-11-10 (implementation, Milestone 8dw): the Bestiary's second pass baked in

Josh went through the Bestiary again, mostly the 42 new pictures from 8dp. His sliders on 43 sprites now replace their manifest `tweak`s, and those sprites are re-cut through `tools/sprite_tweak.py` as in 8do.
- **The Political Merchant** (again "Needs work": "too weird and anime") is drawn as the pack's Minister, a grim courtier with a knife in his hand, and renamed the **Venal Minister**. His bribe, hired help and hidden knife stay.
- **Answered by his marks:** the Thunderer and the Termite Queen are now "Looks right", so both stay as they are. The Rot Bloom is "Looks right" too, with the note "sprite doesn't really make", read as left over from his earlier note, so it keeps its picture.

## 2026-11-10 (implementation, Milestone 8dv): the axe held head up, weapons in metals by quality

Josh: "axe seems to be oriented incorrectly?", then "increasingly better axes should use the better axe sprites (same for all other weapons)" and "you can tint the existing ones different colors too to stretch them further".
- The axe is cut from the mace's frames with a new head, and the mace hangs head down at rest. At rest the axe is now mirrored about the hand so its head is up, and its haft is painted whole from hand to head.
- A weapon's metal follows its quality: Crude iron, Common steel as drawn, Fine silver, Masterwork gold, and a Relic or a named weapon gold with a warm glow. Only the grey (steel) pixels change; wood, leather, gems and the outline keep their colours. The generator's other weapon sprites (the gnarled staff and the like) lack casting and swinging frames, so tints stand in for new shapes.
- Bows have no frames at rest in the generator, so an archer's bow still shows only when they shoot.

## 2026-11-10 (implementation, Milestone 8du): wider screens, the orders panel padded, passives on switches

Josh: "missing padding down by the bottom of this event window. Also if possible some places it might make sense to use more horizontal space, instead of stacking everything vertical. Various windows might be able to fit to the right etc under 'what happened' etc. Also the passives are enabled via checkbox, i think it'd be more satisfying if the UI looked a little more substantial there, like a big toggle on button that highlights the row".
- The orders panel shared a class with the building orders list, which took its padding away; it has its own class now.
- The page is wider (up to 1560px; this is a desktop game) and the side column a little wider. On the expedition screen the formation stands in the side column under "What happened", so the road and its party, satchel and haul run across the main column. In town, "What came of the Omens" is its own panel under the tabs, laid out in columns, instead of the foot of the side column.
- Each passive is a big On/Off switch; a passive that is on lights its whole row in gold and oxblood. One that would go over the budget is dimmed and says what it needs.

## 2026-11-10 (implementation, Milestone 8dt): a battle that ends off screen plays on to its ending

Josh: "the bots are inputting their commands and resolving them instantly, so the combat ends before I see the bots take their actions, it should just continue to play the combat normally and then show us all the victory screen at the end", and "similarly the combat begins before I acknowledge the pop up". When the other Houses' bots finished a live battle, the fight left the state at once and its screen reopened on the ending, skipping every turn not yet played on screen; a fight that started and ended while an outcome card was up opened on its ending too. The client now remembers the turn its live screen had reached: when the battle ends it plays on from that turn to the victory or defeat screen, and one never seen opens on its pause before the fight and plays from the start. A battle the player hid still opens on its ending.

## 2026-11-10 (implementation, Milestone 8ds): allied bots act every turn they can, and step out of shown attacks

Josh: "allied bots are doing a lot of 'move 1 square, then end turn' they should always try and take an action, and mostly move to get target in range or avoid telegraphed attacks". A gambit rule that could not be done (no MP, a cooldown, nothing in reach) used to step toward the foe and Wait at once, ahead of every later rule and the attack. For Scions (bot seats, Sorties, absent players, auto battles) a rule now only moves if it can act from where it lands; stepping closer and Waiting is the last resort, after every rule and the attack. A Scion standing where a shown attack will land (telegraphed, or read by Commune; not a homing one, and not one that picks its own victims as it lands) steps to the nearest safe cell and acts from there, or Defends there if it cannot. Reading taken: creatures keep their old ways, since the enemy numbers were tuned with them; the sweep shows the party losing about 5 points less HP and taking fewer injury rolls, with win rates unchanged.

## 2026-11-10 (implementation, Milestone 8dr): Knit Bone mends a Broken location, and every mend shows

Josh: "seems like knit bone didn't do anything when i cast it?" It restored Durability, but to the most hurt location, which is usually a Broken one, and that location stayed Broken for the rest of the fight (the card still read "Broken" and the next hit there still forced an injury roll). Reading taken from §7.4 ("healers' Durability restoration matters"): any Durability put back on a Broken location makes it hold again. Every restore (Knit Bone, salves, Durability regen) now sends a `mend` battle event: the log says who mended which location and whether it is no longer Broken, a green "+N" pops over the Scion with the location, and the heal animation and sound play. Regen's per-turn mend shows only its number.

## 2026-11-10 (implementation, Milestone 8dq): a cache opens the outcome card with what it held

Josh: "caches should notify of the items they found in a popup". Opening a cache now fills the expedition's outcome card (`told`, headed "A cache" through its new `where` field) with each item and material it added to the haul, and the party waits for every House to close it (`halt`), as after an event. A trapped cache shows the card after its ambush is won, since that is when it opens. Reading taken: the card reuses the event outcome dialog rather than a new popup, so it looks and closes the same way.

## 2026-11-10 (implementation, Milestone 8dp): the Bestiary's "Needs work" sprites are replaced, renamed or removed

Josh marked 46 sprites "Needs work" in the Bestiary and left notes on the rest. What changed:

- **Renamed as he asked:** the Empress of Thorns is **the Emperor of Thorns** (he/him in her lines now; the Arcana card is still the Empress); the Woolly Mammoth is the **Mammoth Emperor**; the Drowned Choir summon (and the Conjurer's spell) is the **Angelic Siren**; Demon Chips are the **Possessed Grimoire** (and drawn as a fanged demon book); the Demon Gunner is the **Demon Artillerist**. The crocodile that spits fire is the **Fenfire Crocodile**, and its snap is now a fire spit; the hippo that spews water is the **Floodmaw**, and its charge is a water deluge.
- **The Twin Tempters** are one figure in one 2×2 body, so Josh's "fine only if there are two" reads as no: the Arcana is **the Tempter**, its quarrel phase is "A Lover Spurned", and Heartwhole's flavour follows. The Twin Rings keep their name (two rings fused into one).
- **New sprites, all from the same Mega Packs, with names and lore to match the picture** (the old colour tweak is dropped with the old picture; mechanics, roles and ids stay): Fool = a court jester (the Fool's Jester); High Priestess = a veiled nun; Judgement = a knight in white (the Knight of Judgement); Moon = a cursed wolf hung with cards (the Moon-Hound); Strength = a red lion (the Red Lion, its club now a paw); Grave Robber = a rotting gravedigger; Vampire = an old count; Fox White Mage → Hedge Hag; Tiger Swordsman → Panther Fiend (the quarry Kesh is now "the Night Claw"); Weasel Ninja → Clawed Stalker; Chained Escapee = a chained bone horror; Armor Narwhal → Hellhorn Elk; Frost Slime → Rime Wolf; Snowman → Frozen Dead; Winter Fairy → Frost Wight; Yuki-onna → Snow Wraith; Axe Executioner → Hooded Headsman; Bandit Thug, Corrupt Cleric (a possessed priest), Heavy Brute (plate and mace) and Political Merchant (a peddler; his pistol is a hidden knife) keep their names; Crossbowman → Antlered Hunter (no crossbow in the packs; he throws spears); Enemy Soldier → Levy Pikeman; Thief → Cutthroat; Toy Soldier → Headless Sentry; Bomber Cactus → Needle Thistle; Devil Tree = a gnarled face-tree; Insect Swarm → Bloodfly Swarm; Propeller Seed → Night Moth; Sprout → Maw Sprout; Mermaid → Deep Priest; Moray Eel → Giant Leech; Tadpole Swarm → Bog Fly Swarm; Death Clown → Grinning Fiend; Succubus = a winged demon queen; Dragon Spear Soldier → Dragon Lancer; Balloon → Swollen Ember; Duck Fighter → Tide Warden; Fairy → Gale Shade. War-Paint Shaman is the Goblin Shaman renamed (Josh liked the sprite; it is not a goblin).
- **Hazards:** the Rotating Saw is removed ("can remove it"). The Explosive Barrel is a **Devil Egg** and the Poison Gas Crate a **Rot Bloom**, same rules, new pictures. The Tinkerer's Shield Drone is a **Warding Shield**, drawn as the cursed shield it already was.
- **Left for Josh:** the Thunderer (his note "bit too anime Zeus" had no verdict and the packs hold no other storm god) and the Termite Queen (marked "Needs work" with no note).

## 2026-11-10 (implementation, Milestone 8do): the Bestiary's colour tweaks are baked into the sprites

Josh went through every sprite in the Bestiary and set its Hue, Saturation, Brightness, Contrast and Warmth sliders on 319 of them. Each tweak is now a `tweak` on the sprite's manifest entry (only the sliders he moved), and `tools/cut-monsters.py` bakes it into the cut picture through `tools/sprite_tweak.py`, which applies the same CSS filter chain the Bestiary showed (`hue-rotate saturate brightness contrast sepia`, in that order, in sRGB; checked against Chromium to within 3 of 255 per channel). The shipped pictures were re-cut from the committed ones with the same function, so the game draws what he saw, everywhere a sprite appears, with no filter at run time (the battle's own glow and hover filters stay as they were).

## 2026-11-10 (implementation, Milestone 8dn): a bigger pool of given names

Josh: **"need a bigger pool of names, seeing a lot of repeats"**. The given names grow from 44 women's and 42 men's to 189 and 198, all medieval European (English, Norman, Frankish, Norse, Occitan, Italian, Welsh and Irish), none shared between the lists or with House names or other content. A new recruit's name is also kept from the dead in every House's Chronicle (`namesTaken`), not only from the living and the muster.

## 2026-11-10 (implementation, Milestone 8dm): rewards grow with foes slain and with the Years

Josh: **"after battle / expedition rewards could be juiced slightly, scaling with number of enemies killed. Probably should get 0.8 to 1.5 levels on average for an expedition, and maybe 90-150 jp on average, probably like 2/3rds that for a rift sortie"**, then **"can gradually increase exp and jp rewards over time but thats like year 1"**.
- A won battle pays each Scion `battleXp` 20 + `killXp` 4 and `battleJp` 25 + `killJp` 6 for every foe slain (not Parts or hazards; progression.ts `battlePay`). A won expedition adds `expeditionXp` 50 and `expeditionJp` 40. Base JP came down (40 → 25, 50 → 40) so the kills carry it.
- Every reward, a Sortie card's own XP and JP included, grows `growPct` 4% for each Year after the first (Year 11 pays 1.4×, Year 20 about 1.76×).
- A Sortie battle pays its card's XP plus `sortiePct` 175% of an expedition battle's pay, since it has no homecoming bonus and only one or two battles.
- Measured over bot campaigns (2 and 3 Houses, 5 seeds each), per Scion, every outcome counted: Year 1 expeditions average 1.07 levels and 128 JP (won ones 1.41 levels, 165 JP); Years 2–6 1.1–1.4 levels and 100–140 JP. Sorties: 0.65–0.69 levels and 77–81 JP, about two thirds.

## 2026-11-10 (implementation, Milestone 8dl): a bot Leader never turns back at the Gate

Josh: **"there was no expedition for multiple years in a row it just short circuited and immediately cut to rift gate"**. His table showed why: House Lachrymore's bot made its Knight Leader every Year, and the Knight's Sanity sat below the bot's retreat mark (15), so it turned the party back at the Gate before the first node. His Scions marched and came home with nothing, which looked like a skipped expedition.
- Josh then: **"bots should probably never be the leader its just kinda wack to have them turn back at all"**. A bot votes for a person's Scion as Leader whenever one marches (the best of them), so a bot leads only a party of bots' Scions. A bot Leader never turns back while a person's Scion marches; with bots alone it keeps its judgment, so all-bot campaigns and the simulator still retreat.
- `botPress` also always presses on while the party has met nothing yet (`e.at === 0`).
- `botField` keeps a Scion below the retreat mark home while it has others, and `botLeader` never picks one; among equals, more Sanity goes first.
- A building torn down or damaged lets go of the assignments it no longer has room for (`lapse`, last taken first), so a razed Chapel doesn't keep its worshippers on the books.
- The retreat line names the Leader who turned back ("Hamelin, the Leader, turns the party back; …").
- The Continue screen's "Copy this table for a bug report" copies the kept table and the start-of-Year checkpoint as text, because downloads are blocked inside the artifact's frame.

## 2026-11-10 (implementation, Milestone 8dk): a Sortie's Scions stay off the expedition

Josh: **"should enforce "scions not on expedition" for rift gate sorties"**.
- A Scion assigned to the Sortie at the Rift Gate cannot take an expedition seat: fielding them is refused ("… is going on the Sortie"), and the seat picker leaves them out. Seats are shared out by the Scions each House has left (`able`), so a House that sends everyone on the Sortie takes no seats. Bots field the same way.
- Josh: **"i sealed a year and it skipped the expedition, and just went right to sorties?"**. The likely cause is Breach in the Wall's calamity (`expedition_delayed`), which shuts the Gate for a Year, while the town showed nothing about it. The Rift Gate panel now says "No expedition this Year" and why, and the Gate keeps an empty card list with that reason (`gate.shut`).
- Reading taken: the Sortie wins because it is chosen first, in the Settlement Phase, before the expedition's seats are dealt. Anyone who must go anyway (an event's Regent) is still kept off the Sortie as before.

## 2026-11-10 (implementation, Milestone 8dj): Old Scar is a bull

Josh: **"change old scar the sacred boar to old scar the sacred bull and use CP_B16_bull_murcian for his image"**.
- The Beast Lands quarry is now "Old Scar, the Sacred Bull". It is a new enemy, `beast_sacred_bull` (a bruiser with Horn Gore and a harder Charge), drawn with the pack's Murcian bull.
- Reading taken: the bull is `addOnly`, so it never turns up in ordinary Encounters. It appears only as the Hunt's quarry, and the Wild Boar stays in the roster as it was.

## 2026-11-10 (implementation, Milestone 8di): spears in one hand, and a free hand strikes harder

Josh: **"spears should be 1 handed, but any 1 handed weapon wielded with no offhand (either weapon or shield) should have a bit of a bonus, maybe 25% more damage"**. Also **"layering for offhand sprites seems a little off, should be in front of the coif"**.
- The Spear base is one-handed now. A Knight can carry spear and shield, and spears can be dual wielded like any other one-hander.
- A one-hand weapon with nothing in the off hand (no shield, no second weapon) gets weapon power +25% (`TUNING.combat.freeHandPct`, first pass). This applies to its basic Attack and weapon skills. Bare hands, creatures' natural weapons and spells don't count.
- A shield's front layer is now drawn above every hat and helm (z 136: over the tallest hat, under crests and weapons). The cutter (`tools/cut-scions.py`) does the same, so a re-cut keeps it.

## 2026-11-10 (implementation, Milestone 8dh): each Scion's own gambits

Josh: **"should be a way to configure gambits per scion, that they use for auto rift battles etc"**.
- The Readying screen has a Gambits list for each Scion: up to 3 rules (§6.11; `TUNING.gambits.maxRules`), each a When, a Do and a Target chosen from short menus. Arrows reorder them and a cross removes one.
  - When: always, first turn, an ally below half or near death, an ally down, themselves below half, below 30% or above 80%, a foe winding up, a foe Marked, three or more foes, or one foe left.
  - Do: Attack, Defend, Wait, or any ability the Scion brings to battle.
  - Target: offered only for single-target acts. Foe acts can aim at the weakest, nearest, strongest, Marked, winding-up, most battered, thickest crowd or anyone. Ally acts can aim at the most hurt or one who is down.
- Reading taken: the rules come first, and when none applies the Scion falls back on how they fought before (the satchel when someone needs it, their usual heals and abilities, then attack). A short list therefore never leaves a Scion idle.
- They apply wherever a Scion fights by gambits: Sorties, a turn or battle handed to the gambits, a "Gambits" table, and an absent player's seat.
- The rules are saved with the Scion. Older saves still load, since the field is optional at the end of the packed row.

## 2026-11-10 (implementation, Milestone 8dg): the crown shimmers

Josh: **"add some shimmer to the animation, and slightly thin out the silhouette on the splash screen so its more implying the crown than drawing it"**.
- Motes of light drift straight up off the crown's outline, each from its own spot, and fade as they rise. A first try had sparks circling the outline and a sheen across the body; Josh: **"everything should just flow upwards not clockwise, and doesn't have to be continuous can just be spawned at any point of the silhouette, and remove the "shine" effect"**.
- Josh: **"add some bubbling of pixels across the main line on the top, like carbonation bubbles floating upwards"**. Small pale pixels fizz up off the torn edge and fade as they rise, kept inside the crown's outline. They stop once the crown is whole, and reduced motion hides them. Josh: **"make the bubble gradient more mixed, doesn't need a solid line delineating it as much"**: the torn part now fades into the cracks over a short gradient, with no bright line at its top, and the bubbles start at scattered depths within that fade.
- The splash's crown is drawn faint: thinner, more broken cracks and a thinner veil of violet. The Rift Gate keeps the full drawing.

## 2026-11-10 (implementation, Milestone 8df): the rift is a crown

Josh: **"The purple rift should probably have a little more texture, it would be cool if it's silhouette could suggest the shape of a crown, both in the splash screen and on settlement screen, maybe even filling in a bit more every year as you get closer to year twenty"**.
- One drawing, `RiftCrown`, serves the splash and the Rift Gate. Five points over a band, the middle point tallest, the edges pushed ragged by noise and the inside veined with darker violet.
- The whole crown is always faintly there as dashed cracks of light. What is torn through fills from the band upward: `year / years`, at least a sliver in Year 1, and all of it in the last Year, when the points close. A bright torn edge marks how far it has reached.
- The splash shows it about a third filled, above the title. Reading taken: the splash has no campaign to measure, so it shows a fixed amount.

## 2026-11-10 (implementation, Milestone 8de): traits that bring resources

Josh: **"Could also add or modify existing house traits that add starting resources or resource income"**.
- Two new economy knobs on House traits. `start.<gold|material>` is given once, when the campaign begins. `yield.<gold|material>` comes in each Reckoning and is tithed to the Commons like any income.
- Changed traits:
  - Old Blood of Kings: +30 Gold at the start.
  - Deep Coffers: +40 Gold at the start.
  - Wyrm-Blooded: +60 Gold at the start (the hoard).
  - Forge-Born: +4 Iron a Year.
  - Hunters of the Deep Wood: +4 Timber a Year.
  - Faithful of the Pale Saint: +4 Essence a Year.
  - Grave-Keepers: +4 Essence a Year.
- New Minor Traits, which bring the Minor list to 29 of SPEC's target of 30:
  - Charcoal Burners: +20 Timber, then +4 a Year.
  - Stonecutters: +15 Stone, then +4 a Year.
  - Full Cellars: +30 Grain, then +4 a Year.
  - Keepers of the Vigil: +4 Essence a Year and Sanity +5%.
  - Deep Delvers: +10 Iron, then +4 a Year.
- The Major list stays at the spec's 20.
- Josh, an hour later: **"since they stack with buildings it should probably be like +4 a year"**. Every trait's yearly yield is now +4, Essence included. The starting amounts stay first-pass.

## 2026-11-10 (implementation, Milestone 8dd): HP that seeps back is shown

Josh: **"Do the house traits apply? I feel like I had sanguine and wasn't healing, but maybe the green healing numbers weren't popping up. They should also be on the character sheet"**.
- They did apply: Sanguine's 5% melee drain reached battle through the birth House (§5.3). It was silent, though. Drains (Sanguine, Draining weapons, draining abilities), Bloodbound and Regen ticks changed HP without any event.
- They now go through one `mend()`, which emits a `heal` event marked `quiet`. Its green number pops and the log says "X regains N HP", with no heal animation or sound, so a drain doesn't look like a spell. `mend()` never pushes HP past the cap and never lowers it.
- Telegraphed attacks (Josh, same morning: the Tree King "occasionally Telegraph one attack always in the top left even if Noone is there… examine telegraphed attacks in general"). The rules were sound: an area attack is aimed at the cell that covers the most foes, and it lands on the whole area. The battle screen, though, striped only the aimed cell, and only on the turn the wind-up began. A Canopy Fall aimed at row 3 was shown as one empty square in the front column. Now every cell the attack will strike is striped, with a slow pulse, from the wind-up until it lands, is broken, or its user falls. A line runs along its user's row, and random or front-of-each-row attacks stripe the whole side (`telegraph.ts`). All 160 telegraphed abilities are covered.
- Each Scion's card lists their birth House's traits after their own, badged House, House flaw, Bloodline or House mark. Wards show the House they were born to. Recruits' cards don't list them, since House traits don't apply to recruits.

## 2026-11-10 (implementation, Milestone 8dc): the browser keeps the whole table

Josh: **"the game should save more periodically, every republish i'm losing my progress if i'm middle expedition or even now after I got back to town"**.
- The checkpoint save (§4.4) stays as it is: the Settlement Phase's first state, the one Vibe Pulse keeps and the one Export writes.
- The standalone host also keeps the whole table in this browser after every move (`sovereign-pact:live`, under 100 KB in a bot campaign). Continue now offers **Continue where you left off**, which resumes mid-Year, mid-expedition or mid-battle, and **Go back to the start of Year N** from the checkpoint.
- Reading taken: a kept table that the current build can't open (a broken record, or every seat's view throws) is ignored, and the checkpoint is offered alone. A finished campaign isn't offered.

## 2026-11-10 (implementation, Milestone 8db): a blow that lands crunches

Josh: **"current sword slice sound effect should play, but it should also play a second sound afterwards if you hit, which is crunchy or impactful etc. maybe depending on the weapon if we have enough, maybe even special sfx and animation coloring for magical weapons"**.
- A Scion's landed blow now plays three layers: the swing, the weapon's hit, then about 60 ms later a **crunch** cut from BOOM Close Combat and Medieval Weapons (Designed), a little quieter than the hit. Blades, spears, knives and thrown weapons split flesh (Blood Splash Medium); bows and crossbows sink in (Blood Splash Soft); axes, maces and staves break bone (Bone Break Hard); fists and instruments thump (Kick Torso Hard).
- Reading taken: the crunch follows what is struck too. Armored foes and constructs ring like plate (Armor Full Plate Impact), the undead crack like bone under any weapon, and spirits make no crunch. A miss plays no crunch. Creatures' own blows keep their bites and claws, which are crunchy already.
- A **magic weapon** is one whose blow carries an element: an elemental weapon, a Fire/Water/… edge, or an enchantment. Its blow adds the element's impact sound after the crunch. It is now drawn as its own slash, stab or shot in the element's colours, with the wielder wreathed in the element, a burst after the cut and mixed sparks. Before this it was drawn as a conjured spell. Hits now name the edge that added to them (`edge` on the hit event).
- Josh, same night: **"The mortal wound text could be a little more flavorful. "The know that death comes for them, and yet they fight on for their house and their companions.""** The Mortal wound now reads "They know that death has come for them, yet they fight on for their House and their companions. Last Stand until the battle ends, then death."
- Up to ten cues a turn (was six). The cutter takes an optional `lufs` per cue for layers that sit under another.

## 2026-11-10 (implementation, Milestone 8da): the charge's own color

Josh: **"should probably be able to choose the "Charge" color on your house emblem"**.
- The Emblem step gets a third row of swatches, **Charge color**, from the same palette as the House colors; both charges take it. **Let the heralds choose** goes back to the old rule (the second color on a plain field, bone or sable on a divided one), which stays the default for new and rerolled Houses.
- Stored as the emblem's optional `chargeColor` (a palette id); a color outside the palette is refused. The field still always wears the House colors (8ab).

## 2026-11-10 (implementation, Milestone 8cz): a choice names its Scion

Josh: **"i wouldn't mind the event saying the specific scion who is qualifying for the criteria, "The sharpest eye - Bob - takes up his contest, sure of his aim". Make sure you highlight his name in house color too."**
- **The name goes after the subject phrase** a choice opens with ("The sharpest eye", "The one with the most kills", "Let your wisest"), set off by commas, in the House's text colour (its primary, or its secondary when the primary is too dark to read). Commas rather than dashes: they read as plain prose, which is what 8cy asks of the text.
- **Who is named:** on the vote card, the Scion the House has put forward, else the one the rule would choose; on the outcome card, the one it fell on, and "It fell on X." is then dropped. A random pick, a vote of the whole party, and choices that do not open with their subject ("Leave it to chance") keep their words as written; the card still says whom they fall on.
- The phrase is found from the words themselves (`Named.tsx`); a test checks it only ever cuts between words for every event.

## 2026-11-10 (implementation, Milestone 8cy): event prose without the AI tells

Josh read the 8cx rewrite and said: **"Your writing style is indicative of Ai. See for example "He wakes in time to shoot, one-eyed and very accurate". Noone forgot he is one eyed from previous statement, seems like your penchant for summarizing what is going on. You also frequently just append random stuff with "and", try a semi colon a comma a new sentence."** His model line: "The archer stirs and swiftly looses an arrow which finds its mark with precision." He asked for every description to be checked again; the flavor stays.
- **Every event's opening, choice labels and outcomes were reread** and rewritten where they had either tell. Text only; effects, weights and subject rules are unchanged.
- **No restating.** An outcome never repeats what the opening or the choice already said (the one-eyed archer, "it is only ash, after all") and never ends on a summing-up quip ("That is worse.", "For now, at least.", "Perhaps it was.").
- **No "and" chains.** Clauses are joined with a comma, a semicolon, a subordinate clause (as, while, until, which) or a new sentence. "And" still joins two actions of one subject or a pair of nouns, as in Josh's own line.
- **Full sentences.** Fragment outcomes ("Out, gasping, sand in everything") become whole sentences in his slightly formal register.
- **Josh's own lines from the Event Book stay as he wrote them.**

## 2026-11-09 (implementation, Milestone 8cx): choices and outcomes in Josh's own style

Josh rewrote eight events in the Event Book (Altar of Hands, Abandoned Kennel, Altar of Scars, Amber Cliff, Ancestor's Shield, Ant Lion, Antler Crown, Abandoned Mill) and asked: **"I've updated some events with my desired writing style and some notes if you think you can emulate it. Do not over index on my specific word choices but the tone and style are appropriate."**
- **His edits go in as written,** with spelling and punctuation tidied ("giving in to", "its place").
- **The style, as read from his edits:** a choice says what you do *and why*, or what pulls at you ("hoping to glean some insight", "no good can come of this", "without a second thought", "so that it may bring glory to your House"); it may run to a long sentence. Words lean old and grave (forsake, plunder, dispatch, usurp). Choices that name who acts keep that subject. An outcome adds one beat of aftermath or feeling after what happens ("yearning for what could have been", "They are better left undisturbed.").
- **His notes:** the Kennel's "take the best of them home" no longer gives a recruit (a hound is not a Scion); the hound runs at its rescuer's heel, Keen-Eyed for 2 Years, as the Kennels' own order gives. The Ancestor's Shield shows each House its own arms, and the Houses bicker over it. The Ant Lion no longer gives wyrmbone (a rare material for buildings' level-3 orders); killing it gives a new named spear, **The Ant Lion's Mandible** (Venomed, Keen), once a campaign. An expedition event's `item` can now name a named item.
- Then every other event's choices and outcomes are rewritten the same way, in batches, a PR each. Effects never change.

## 2026-11-09 (implementation, Milestone 8cw): richer prose for choices and outcomes

Josh, after the 8cv pass: **"do the same process with the choices and outcomes, although don't make them too hard to understand, just improve the prose, make the options a little more ominous when possible"**.
- **Choices** stay one plain sentence that says what you do; each gains a little menace. A choice that names who acts ("The strongest...", "Its House...") keeps that subject, because it tells the players who the rule will pick.
- **Outcomes** get one to three sentences in the same voice as the openings, and always agree with their effects: a Sanity loss reads as dread, a fight reads as something arriving, a gain reads as a gain. Outcomes that already read this way keep their words.
- Tests that matched a choice's words now read the label from content.

## 2026-11-09 (implementation, Milestone 8cv): richer event prose

Josh: **"give all of these event descriptions more evocative and detailed prose, nothing too crazy but try to help set the tone of the game overall"**.
- **Reading:** "descriptions" is each event's opening text, the part read before anyone chooses. Choices and outcome texts keep their words; Josh can reword those in the Event Book.
- **The model is Josh's own rewrite of the Abandoned Kennel** in the Event Book: two to four plain sentences, about twice the old length, one concrete, sensory detail that makes the scene wrong or sad, no flourish. Every fact a choice relies on (who is heaviest, most haunted, a House's arms, a toll) stays in the text.
- Done in batches, a PR each, expedition events first, then settlement, House and crisis events.
- **Town events** (settlement, House, crisis) were mostly written in the dark passes of 2026-11-03 and already read this way; only the 29 short or plain ones are rewritten, the rest keep their words.

## 2026-11-05 (implementation, Milestone 8cu): new Settlement music, no House themes for now

Josh: **"I added some more music, replace the ambience music with those. Remove the theme selection for now for the house, i may add it back later if I find appropriate songs"**.
- **Reading:** "the ambience music" is the town's background music, the six Settlement themes a House chose from. The expedition's road music (Dark Fantasy Ambient) and every battle track stay as they were.
- **The town plays the three new Leberch tracks** ("Dark Cinematic" 626823, 628051 and 628203), one a Year in turn, the same for every House. The six old Settlement themes no longer ship (git keeps them if a House theme comes back).
- **Founding has no Theme step.** The founding screen always plays The Faded Rose. A House's `theme` field stays in the rules, unused, so saves and a later theme picker need no change.

## 2026-11-04 (implementation, Milestone 8ct): learning an ability sounds dark, not bright

Josh: **"the bell / chime stuff ain't it for the learning abilities, sounds really weird"**.
- **No bells or chimes.** Learning an ability now plays a deep wooden boom, like a heavy tome shutting (Magic Construction Kit "Effect Impact Wood"), with a low whisper rising under it (Arcane Forces "Whispering Death", slowed five semitones and muffled above 3.5 kHz). Knowledge in this world is forbidden and costly; it should sound that way.
- `tools/cut-sfx.py` gained two optional cue fields, `pitch` (semitones) and `lowpass` (Hz), so a cue can be cut darker than its source. The whisper is also the battle's `cast_dark` source, but slowed and muffled it no longer sounds like it, and learning happens only in town.

## 2026-11-03 (implementation, Milestone 8cs): status lines in words, no shared first names

Josh approved two fixes spotted in the screenshots ("Jocelin is sleep"; two recruits both named Ursula).
- **The battle log reads a status as English.** A state reads "is asleep / is poisoned / is knocked down" and "is no longer …" when it ends; a buff reads "gains Protect" and "'s Protect fades"; any other harm reads "suffers Hex" and "is free of Hex" (`statusLine` in `combat/render.ts`).
- **No two people in play share a first name.** A new recruit's given name is drawn from the names no living person and no muster volunteer already has (`namesTaken`); only if every name of that sex is taken may one repeat. The dead's names come free again.

## 2026-11-03 (implementation, Milestone 8cr): gear choices shown with their numbers

Josh: **"the exact stats of gear and their effects are kinda hard to understand from a drop down menu"**.
- **Each slot on the paper doll shows the worn piece's numbers** under its name. A weapon shows Power, Accuracy, Crit and Weight. Armor shows Defense, the Durability it adds to its location, Evasion and Weight. A shield shows Guard. A staff or focus shows its spell and MP bonuses.
- **"Wear…" is no longer a dropdown.** The slot's Wear or Change button opens a panel of cards under the doll, one for each piece of the House's that fits. Each card shows:
  - the piece's tier and item level;
  - every number, with the change against what is worn now: better in green, worse in red, and anything that would be lost spelled out;
  - how it fights: one- or two-handed, melee, reach or ranged, armor it ignores, TP on hits, slower attacks, what its crits inflict, where it aims;
  - each property with its rolled value and what it does, bad ones and curses in red.
  
  A cursed piece warns that it cannot be taken off. Wear on a card puts the piece on and closes the panel.
- **Where the numbers come from:** `itemSheet()` in `items.ts` reads them from the same formulas battle uses (`weaponOf`, and the armor block of `gearTotals`), so the screen cannot drift from the rules.
- The market's item names show the same numbers when you hover over them.

## 2026-11-03 (implementation, Milestone 8cq): menu and confirmation sounds

Josh: **"Could use menu and confirmation sfx for equipping gear, changing jobs, learning abilities and selecting moves in battle, or general when making selections"**.
- **Every choice in the game makes a sound.** Buttons, tabs, lists, boxes and the settings all click. One listener on the page plays each control's own cue, so a new screen has sound without any extra work.
- **The default sounds:**
  - a small siege latch for choosing;
  - a soft cloth whoosh for Back, Cancel, Undo, Decline, Withdraw and unticking a box;
  - a turned page for a tab, and for opening the settings.
- **Pointing at a battle command or a Job icon** ticks with a crossbow latch. Moving the target cursor ticks the same way, by mouse or by arrow keys.
- **Committing a turn** clunks with a heavier latch. That covers an action that goes at once (Defend, the gambits, a self-cast), Confirm on a target, clicking the target itself, Strike in a combo, and Keep on the dice. A choice that still needs a target only clicks.
- **Readying:**
  - Taking a Job rustles leather.
  - Learning an ability: see 8ct (the glockenspiel and choir were replaced). A control's `data-sfx` can name two cues, split by a space, to play together.
  - A locked Job knocks dully on wood.
  - Putting on gear sounds like the slot: a sword's handling for either hand, a helmet's visor for the head, chain mail for body, hands and legs, a dagger's small metal for an accessory.
  - Taking something off rustles leather.
- **Sealing the Year and swearing the Pact** strike a soft gong.
- **Where the sounds come from:** 14 cues, cut from BOOM's Medieval Weapons and Magic construction kits on Josh's PC. Their source files are listed in `content/audio/sfx.json`. Each cue is matched to a set loudest point; a click is too short to measure for loudness the way the battle cues are. They play at 80% of the sound effects volume, and the same Sound effects switch turns them off.
- **Reading taken:** body armour always sounds like mail, even a robe. Choosing a sound by what an item is made of can come later.

## 2026-11-03 (implementation, Milestone 8cp): heals, blessings, conjured spells and thrusts

Josh: heals and buffs **"feel kinda flat"**; spells should be **"conjured up around them, like fire ball comes up out of the ground as they are wreathed in red magic, then turns and seeks out the foe"**; **"Cures are like white or blue or green particles enveloping someone and spiraling upwards"**; the spear's pierce looked like a slash, and should be **"a line poking forward and impacting"**.
- **Blessings and curses are drawn.** A buff laid on an ally, a cure, or Sanity restored is a boon. A debuff that comes with no blow is a bane. Before, only hits, misses and heals were drawn.
- **A heal or a boon:** the caster rises a little in a ring of its colour while motes arc across to the target. At the target a shaft of light falls, a rune ring climbs them, and they lift and glow. A boon shows the status's own glyph in its colour (Haste, Protect, and so on) and gives the screen a faint wash.
- **A cure** wraps the target in white, blue and green motes that spiral up. Restored Sanity does the same in its blue.
- **A bane** runs the other way: its ring closes in, its glyph sinks, and the target dims and shudders.
- **A spell** begins with a circle on the ground and the caster wreathed in its element. The bolt rises out of the ground beside them, swells, then turns and arcs across to seek its foe. Spells now land about a fifth of a second later than before, and their impact sound moved with them.
- **Spears and knives stab.** A shaft of light drives straight through the target, a point of light bursts where it goes in, and sparks spray out the far side. They have no slash and no rush streak.

## 2026-11-03 (implementation, Milestone 8co): pictures in the logs

Josh: **"I wouldn't mind some symbology in the what's happened and combat logs, using sprite face icons and house sigils, or spear or sword icon for damage type or fire icon for fire damage or poison icon when someone gets poisoned"**.
- **Each battle log line leads with who acts**: a Scion's head (cut from their own sprite) and their House's arms, or the creature's sprite.
- **It ends with what kind of harm it was.** A hit shows its element (fire, water, earth, wind, holy, dark), sorcery for an elementless spell, or the striker's blow: blade, axe, blunt, thrust, fist, arrow, and for creatures teeth, claws or a crushing blow. Healing, injuries and blows to the mind have their own marks; a status laid shows its own glyph in its colour (poison's skull, burn, bleed and the rest, as on the field); a death shows a cross.
- **The Chronicle ("What happened")** gives each line the arms of the first House it names and the head of the first Scion it names.
- The marks are small line drawings in the game's muted palette, not emoji, so they sit with the dark look.

## 2026-11-03 (implementation, Milestone 8cn): the chance to hit, shown while aiming

Josh: **"I would also like to be able to see hit chance when selecting a target"**.
- **Each foe a single-target choice can reach now carries its chance to hit** (`hit` on the turn's `unit` aim, from the same `hitChance` the battle rolls against, so the shown number is the real one). Allies are not given a number: help always lands.
- **While aiming**, every foe in reach wears a small "N%" badge, and the command bar reads "N% to hit." for the one under the cursor. A sure hit (100%) shows nothing, to keep the field clean.
- Fixed along the way: The Night Mason (and any "raise a building" effect) crashed for a House with no building left to raise, so the choice never took and the Year could not be sealed. It now raises a new building, as its text says.
- Areas show no chance yet: each cell they cover rolls on its own, and a list of numbers over a blast would clutter more than it tells.

## 2026-11-03 (implementation, Milestone 8cm): what was decided, under the chooser's sigil

Josh: **"there should be a moment where when decisions are resolved be it expeditions or events or anything else, there is another modal or prompt where people can see what the effects are"**, and **"Maybe even an house sigil flare"**.
- **A "What was decided" card** opens in the Settlement Phase whenever something new has been resolved since this seat last looked. It covers every town event, Crisis, Council vote (spend or levy), Year order and Altar offering. Each account sits under the sigil of the House that chose it, and the sigil flares as the card opens; what the whole city decided sits under the city's mark. Each seat sees each account once; the client remembers what it has read.
- Expeditions keep their own cards (an event's outcome, the camp, the homecoming).
- **Council votes and Year orders now leave an account** in the same record as the Omens. A vote's account gives the hands for and against, whether a tie was broken, and what moved. An order is told only to its own House. An offering is told to all, since the altar stands in the Commons.
- "What came of the Omens" in Decisions lists these too, with titles for the Council, orders and the altar.

## 2026-11-03 (implementation, Milestone 8cl): Year orders on every building

Josh: buildings **"don't do much and the resources don't really matter other than gold"**. He ruled out upkeep on the decision card: **"No, only Year orders"**.
- **Every building has Year orders** (`orders` in buildings.json, orders.ts): 20 across the 16 buildings. Once a Year each standing building may be given one order its level allows. The order spends materials, and rare ones at level 3. What it makes uses the town-effect vocabulary, so it is data:
  - Forge: a Common piece; a Fine piece at level 2; a Masterwork with Wyrmbone at level 3.
  - Workshop: Firebombs; Caltrops and a Net at level 2; Lanterns and Signal Flares with Voidglass at level 3.
  - Training Ground: drill one Scion (+120 XP, +60 JP).
  - Infirmary: surgery that mends one Scion's oldest Moderate injury.
  - Shrine: one Scion Devout for a Year.
  - Kennels: a hound, one Scion Keen-Eyed for a Year.
  - Chapel: a vigil for Doom −1 and Sanity.
  - Crypt (level 3, Hollow Ivory): ask the dead for JP and Lore.
  - Scriptorium: Lore.
  - Hall of Petitions: a recruit for Grain.
  - Vault (level 2): Intrigue for Gold.
  - Watchtower: Accord for Timber.
  - Producers: Gold for a night shift's extra output.
- An order is private: it goes in the House's own notes, as a build's purpose does.
- The Forge's and Workshop's level texts now say what their orders make, in place of the crafting text that never did anything.
- Bots don't give orders yet.

## 2026-11-03 (implementation, Milestone 8ck): the Commons Council, first part: districts, host perks, the levy

Josh: **"There is very little interaction on the commons projects, these things should be debated by the players."**
- **Districts.** A proposal to spend the Commons names the House whose district the project would stand in (the proposer's by default). The vote decides both at once. A project paid for by pledges alone stands in its biggest pledger's district. Once sited, a project stays where it is, and later levels and proposals keep it there.
- **Host perks.** Every project now gives its host a small perk each Year at the Reckoning (`host` in projects.json): resources or score, such as the Granary's +10 Grain, market tolls and shop rents in Gold, the Cathedral's Essence and Renown, the Court of Peers' Intrigue. So where a project stands is worth arguing over.
- **The levy.** A House may use its one proposal of the Year to move a levy instead. If it passes, every House pays 15 Gold (or what it has) into the Commons, whatever it voted. Bots vote for it when they have three times the levy to spare. There is no levy with one House.
- Still to come: a Council vote on which branch of the tech tree grows next, and seizing a defaulter's pledge.

## 2026-11-03 (implementation, Milestone 8cj): the Altar of Offerings; the tree shown in the Commons

Josh: **"some let you sacrifice small stuff for an expedition bonus"**.
- **The Altar of Offerings** is a Commons project with no prerequisite. Once it stands, each House may lay one offering a Year in the Settlement Phase, and its Scions carry the boon on that Year's expedition (first pass, `TUNING.commons.altar`):
  - 15 Grain: every battle opens with 15 TP.
  - Its last-sworn recruit: max HP +10% and crit +5%.
  - 15 Sanity from each of its Scions: Accuracy +5 and injury rolls +1 step.
- The offering is public: the altar stands in the Commons, and the log says what was laid. It is cleared when the next Year opens.
- **The Commons panel** now lists what stands (with levels) and which projects wait on another, so the tech tree can be read before it can be built.

## 2026-11-03 (implementation, Milestone 8ci): the Commons tech tree, Flesh and Fortune

Josh: **"make some commons only buildings have tech tree effects, that can broadly help outcomes in the settlements. Maybe 1 provides a small bonus to durability of body parts, some make better items more likely to appear... some add a chance for extremely potent "savior" recruits to appear in pools"**, and **"Some might give a small bonus to injury roll, or like a 1 time get maimed instead of die thing"**.
- **Projects can carry battle mods** (`mods` in projects.json), which every Scion carries once per level standing.
- **The Flesh branch:** *Armour of the Pact* (2 levels: Durability +10% at every location per level) → *Bonesetters' Hall* (injury rolls +1 step) → *The Last Rite* (once in each Scion's life, a roll that would kill them or leave a Mortal wound takes an arm instead; the Scion remembers it was spent).
- **The Fortune branch:** *Rift Assayers* (needs the Great Market; 2 levels: each find and each shop lot has 15% per level to come a tier finer, never past Masterwork) → *Bell of Saviours* (2 levels: each arrival has 6% per level to be one of the Foretold, a prodigy with +4 to every stat but Speed). Only their own House sees that a recruit is Foretold.
- Still to come on this tree: the Altar of Offerings (a small sacrifice before an expedition for a bonus on the road), and Council votes on which branch grows next.

## 2026-11-03 (implementation, Milestone 8ch): Houses against Houses, and trouble at home

Josh: **"Maybe the events force you to exchange wards with another house due to rising tensions, like a marriage pact"**, **"buildings can be destroyed or gifted"**, and **"drama amongst the houses"**.
- **Five settlement events** that set the Houses against each other: *The Hostage Peace* (the House with most Scions must swap Wards with a House it names, or bribe or refuse), *The Stolen Reliquary* (an accusation, or buy the relic back quietly), *The Gallows Bargain*, *The Feast of Mending* (feed the table or poison a named rival's cup; everyone giving raises Accord by 6), *The Gilded Coffin* (a sealed bid in iron).
- **Six House events**: *The Old Debt* (pay gold, or give a building to a House you name), *The Ancestor Returns*, *The Night Mason* (a building raised overnight for teeth, years of life or a recruit), *The Ward Who Will Not Eat*, *The Heir at the Window*, *The Knife in the Bed* (strike back at a named House, or send a champion after the truth).
- With batches 1 and 2 that makes 47 new town events and Crises.

## 2026-11-03 (implementation, Milestone 8cg): eight Crises, and omens of the four arc bosses

Josh: **"Some of these can also be ominous fore shadowing of events to come later in the time line"**, and **"some events that have a chance to increase accord or reduce doom"**.
- **Eight new Crises**, two of them only in their arc's run-up: the Wolf Winter (Years 1–6, before the Siege Beast), the Debt of the Crown (6–10, the Cursed King's drowned collectors), the Hollow Harvest (10–15, the Unknown Mother's pale seeds), the Rift Storm (12–20); and the Ossuary Collapse, the Drowning Flood, the Sleeping Sickness and the Cathedral Bleeds at any time. Each Triumph cuts Doom or raises Accord; each Calamity costs Scions, buildings or Doom. Most have a private temptation.
- **Eleven arc omens**, each in the Years before its boss. Siege Beast: *Hoofprints in the Snow* (chains *The Beast Calls*). Cursed King: *The Drowned King's Tax* (paying chains *The King's Favour* for that House), *Dreams of a Drowned Crown*. Unknown Mother: *Seeds in the Granary* (planting chains *The Fields Sing*), *The Midwives' Ledger* (an accusation). End Ruler: *The Empty Throne*, *The Pact's Ink Runs* (a vote), *Voices from the Gate*. They foreshadow in text and in what they leave behind (marks, curses, Doom); none changes the boss fights yet.
- A chained follow-up meant for one House is a House event, since a settlement event drawn from the timeline is opened for everyone.
- Bot campaigns (sim, 2 Houses, 6 seeds) still lose every time; Accord now collapses first in 3 of 6 rather than 1, which the Commons Council work should give players the levers to answer.

## 2026-11-03 (implementation, Milestone 8cf): the first macabre batch, omens that come back, relics found only in town

Josh: **"Some of these can also be ominous fore shadowing of events to come later in the time line"**, **"powerful artifacts up for grabs"**, and settlement events **"repeat constantly"**.
- **17 new town events**, all with a price or a risk on every side: a bone auction and an iron crown sold by sealed bid, a flayed steward and hanged men's testimony that ask each House to name the guilty, a marriage of crows that swaps Wards with a named House, a surgeon and a hollow table that take recruits or test a champion, a tithe of teeth and a vigil of candles that can cut Doom, a saint in the well that leaves a mark on the House.
- **Chained events.** An event marked `chained` is never drawn; it comes only when an earlier one put it on the timeline (hidden, so it shows as "?" until a Watchtower reads it). The first two: paint over the weeping foundation and, two Years on, *What the Foundation Held* opens under that House; take the Twelfth House's gifts and, three Years on, *The Twelfth House Collects*.
- **Town relics.** A named item marked `town` is found only through a town event (a prize, a gift, a thing dug up), never in a haul, and each is an artifact. Four so far: the Hand of the Last Bishop, the Iron Saint's Crown, the Foundation's Heart, the Signet of the Twelfth House.
- **No repeats for 10 Years** (was 6) while any other event is eligible.
- **Crises stay at about 40% of Years** (§8.8) however large the pool grows: the Omens roll Crisis or not first (`TUNING.crises.pct`), then draw by weight within that side.

## 2026-11-03 (implementation, Milestone 8ce): champions, sealed bids and accusations

Josh: **"There should be some real chances for drama amongst the houses... their scions should be imperiled at times, there should be powerful artifacts up for grabs"**, and **"I would also like to be able to see hit chance"**.
- **Champions.** An option with `champion` asks its House to put one of its Scions forward. The Scion passes at 50% + 5% for each point of the stat (plus half their level) over the event's mark, between 10% and 90% (`TUNING.champion`); the chooser sees each Scion's chance before choosing. Outcomes say whether they follow a pass or a fail, and `scion: { who: "champion" }` falls on the champion alone. The account opens "X comes through." or "X fails."
- **Sealed bids.** An option with `bid` takes an amount of a resource, paid as it is made and gone whether it wins or not (to whatever sold it). The highest bid wins the event's `prize`; a level top bid goes to the higher Renown and costs Accord as a tied vote does. Other Houses never see a bid. Bots bid the least they may.
- **Accusations.** An option with `accuse` names a House; the event's `blamed` falls on the House most named. When the most named are level, nobody is blamed, and the bickering costs Accord as a tied vote does. Under the secret rule, who named whom stays hidden until the end.
- All three are offered only where Houses decide for themselves, never in a vote.

## 2026-11-03 (implementation, Milestone 8cd): town events as trades

Josh: **"These should involve potential trade offs as well. It might want some recruits in exchange for items or consumables or resources, it might apply some traits to your house or some of your scions, but they should generally be like macabre and spooky"**; buildings **"can be destroyed or gifted"**; **"Maybe the events force you to exchange wards with another house due to rising tensions, like a marriage pact"**.
- **A price on an option.** `cost` (stores, Gold, recruits) is paid in full when the option is chosen, and the option is offered only to a House that can pay. Recruits handed over are the last sworn first. The cautious way out never has a price (a content test holds it).
- **Naming a House.** An option with `target` asks its chooser to name another standing House. Effects `to: "target"` touch that House; `gift` passes a level of one of the subject's buildings to it; `ward_swap` has the two Houses exchange their youngest Scions as Wards (the usual Ward rules then apply). Only an event one House decides may ask this, never a vote. Bots name the most renowned other House.
- **What an outcome can give.** An item (a named artifact if it is not yet made, else one rolled at a tier), consumables, a House **mark** (`house_trait`), a building torn down (`raze`) or raised a level (`raise`), and a Scion effect on several Scions at once (`count`). The outcome card says each of them.
- **Marks.** A new House trait kind, `mark`, laid only by events and never chosen at founding: eight to start (Wed to the Grave, Ash-Crowned, The Bell Tolls for Them, Blood Price Paid, Tithe-Bound, Watched by the Rift, Salted Thresholds, The Mother's Mark), each a boon with a bane. Reading: placeholder names in the game's voice; Josh may rename.

## 2026-11-03 (implementation, Milestone 8cc): overseers, no sealing with a question open, bots that come round

Josh: **"there are so many buildings you would never be able to build them all, let people construct multiple buildings if they have a scion to oversee extras"**; **"make sure events that require everyone's input are addressed prior to seal year"**; **"in bot games they pick options before I even read them, meaning it's always accord loss if I disagree, there should be a chance they decide to agree with you instead so accord is preserved since they want to survive as well, at least to some extent"**.
- **Oversee works.** A new Year assignment, the Masons' yard in each House's district: each Scion or Retired on it lets the House start one more build or upgrade that Year (up to 3, `assignments.overseeSlots`). An overseer cannot be moved while the build they allow is going up; take the build back first. Reading: overseers on the expedition still count (they set the works going before they leave).
- **No sealing with a question open.** A House cannot seal the Year while a vote or a town event it decides waits on its answer; the Seal button says which. A new proposal to spend the Commons unseals the other Houses so they can vote. The cautious option at the seal stays only as a safety net.
- **Bots come round.** The state now knows which seats bots play (a bot's moves are marked; a person's move clears the mark). When a vote or the Rift Gate card vote is settled and the people at the table agree on one choice, each bot that voted otherwise switches to it at 60%, +1 for each point of Accord below 50, up to 90% (`tracks.botAgreePct`, `botAgreeMax`). People never have their votes changed, and when the people are split, bots keep theirs.

## 2026-11-03 (implementation, Milestone 8cb): a restore on a whole party just says so

Josh, on 8ca's carry-over: **"It doesn't have to carry into the next event, it just has to say they are healed (full hp)."** The carry-over is gone: a restore that finds a Scion already whole does nothing more, and the outcome card says so ("The party is already at full HP.", or "Cecily is already at full HP and MP." when only some are). Supersedes 8ca's first bullet.

## 2026-11-03 (implementation, Milestone 8ca): no restore wasted; still tabards; a log that keeps its place

Josh's playtest: the Hollow Oak's "Let them be" (HP +10% to a party already whole) showed **"Nothing you can see has changed"**; **"something on my units chests is blinking in and out of existence"**; **"there should be a limit to the combat log, it seems to be growing window size"**.
- **No restore wasted (rules).** 107 event outcomes only restore HP, MP or Sanity, and do nothing to a party already whole. Now a restore that finds a Scion whole carries into their next battle instead: HP as Regen, MP as MP Regen, Sanity (a steady mind) as TP Regen. The outcome card says so ("already whole: it waits for the next battle as Regen"). Only on the road, not at home. Reading: the pillar that every event does something, taken as the smallest change that keeps each outcome's meaning.
- **Still tabards.** The idle rows borrow their second frame from the walk; a tabard or sash mid-stride is a different shape, so the chest flickered between two looks every 400 ms. `tools/cut-scions.py` now holds the first frame (risen 1 px with the body) for tabards and belts, as it already did for weapons, and the shipped sheets were patched the same way.
- **Tower shield in House colors.** The generator's scutum comes only in its white cloth ramp and names no material, so it stood bone-white; it is now recolored as cloth like the heater.
- **The log keeps its place.** The middle column takes its height from the grids beside it (`contain: size`), so a long log scrolls instead of stretching the screen.

## 2026-11-03 (implementation, Milestone 8bz): the party waits for every House; why a battle is fought; the Gambler's dice in the open

Josh's playtest: **"it didn't really explain why we had to instantly fight the willbound star after a battle"**, **"all the battles are one after another no time to do anything, or click next battle"**, **"it would be cool if gamblers on their turn you saw two dice roll, and it made dice roll sfx, and it showed you the number"**, **"it didn't seem like i was being asked if i wanted to double down"**, **"need a way to acknowledge the d20 injury roll screen"**, **"mousing over status effects should give a tooltip"**, **"hp tooltips are appearing behind enemy sprite"**, and **"mousing over an enemy target should highlight which enemy they are in the enemy list"**.
- **The party waits (rules).** A bot Leader pressed on the moment a battle ended, so the next battle began while the last one's end was still on screen. Now, after a won battle that does not end the expedition and after an event's outcome, every House walking with the party is listed in `expedition.halt`; the Leader cannot press on or turn back until each has sent `onward`. Bots send it at once; a person's screen sends it when nothing is left to read (the battle's end, the outcome card). Other Houses see whom the party waits on. Reading: this is a pause, not a vote, so it never costs Accord and a House cannot refuse.
- **Why this fight.** Every battle's opening card now says why it is fought: an Encounter found the party, the Cursed King's raid, the quarry's lair, the boss at the end of the road. An Arcana says which Major Arcana turned face up, that it cannot be gone around, and what beating it gives: its Relic in the haul, and its trait for any Scion born under that card (named, if one walks with the party). A live fight now opens on this card even when the foes moved first.
- **Dice in the open (rules).** Every throw records both dice (`lots`/`fizzle` events carry `dice`, Cast Lots is marked `cast`), using the same random draws as before, so the simulator's results do not change. A turn that waits on a House now shows its start (Cast Lots) before the House chooses. A commanded Knife Toss or Fortune's Cure throws its dice first and the turn waits: the House sees the total and chooses **Keep** or **Double Down** (up to 3), each throw shown as it lands; a throw lower by the fizzle margin fizzles the move. The battle checks the choice on a copy before any die is thrown, so a refused choice throws nothing. Handing the turn to the gambits keeps the dice. Bots and gambits still never Double Down. SPEC §12.2 already reads this way ("offer Double Down"); Milestone 2e's "part of the action" now holds only for the simulator and gambits.
- **Dice on screen.** A tray above the log shows each throw: two dice tumble, land on their faces, the total, and for Cast Lots what that total does (§12.7). The dice sound is made by `tools/cut-sfx.py` (`synth:dice`, two bone dice clacking to rest), since the BOOM packs have none; it is our own work, so it needs no credit line.
- **Injury rolls** get a **So be it** button once the die lands; it puts the card away and moves on.
- **Tooltips and hover.** Each status chip and badge says what the status does (`statusAbout`, numbers from `tuning.ts`). The combatant under the mouse draws above its neighbours, so its name and HP are never behind another sprite, and lights up in its side's list; hovering a list entry lights the sprite.

## 2026-11-03 (implementation, Milestone 8by): a battle screen that fits and keeps its frames; read the event before the fight

Josh's playtest: **"the actions and 1 2 4 speed toggles are still kinda clipping"**, **"the combat log is on the left, it should be in the middle of the two battle sides"**, **"enemies are persisting on the map when they have 0 hp, greyed out til another scion acts"**, **"there should be more visible status ailment icons, and in some cases outline tinting for sprites"**, **"sprout particle explosion attack also causes frame loss, similar to ember ... investigate it for all particles like that"**, and **"it's still not letting me process what happens in events, just putting me straight into combat"**.
- **Frame loss, measured.** A headless 20-second Tree King fight at 1x counted frames over 50 ms while switching effects off one at a time. The cost was not the particles: it was the spell's full-screen wash (`backdrop-filter` with a blend mode, which re-filters every pixel of the screen each frame) and the `filter` on the tilted, tiled battle floor, redrawn whenever anything moved above it. Washes are now plain color gradients faded by opacity, the floor is darkened by a veil instead of a filter, and the bursts and flashes lost their blend modes. Long frames: 30 → 1. Every spell (Ember, the Sprouts' Creeping Root, Holy) used the same wash, so all are fixed together.
- **Layout.** The log sits between the two grids. The speed buttons and the orders share one footer pinned to the bottom (two separately pinned bars covered each other when the screen scrolled), and the grids size to the window's height so nothing scrolls on a desktop screen. The selected speed reads gold on dark.
- **The fallen.** A foe that dies flashes white, greys and sinks away on the turn it dies (it still leaves the grid a turn later, as before, but is invisible by then). A fallen Scion stays, faded.
- **Statuses.** Each sprite carries a badge per status (glyph and color in `statusLook.ts`, names on hover); ailments you must notice (poison, bleeding, burning, frozen, stopped, stunned, asleep, slowed, rooted, afraid, mad, confused, charmed, berserk, hexed, marked) also outline the sprite in their color. The outline is static, so it costs nothing per frame. The side panels list statuses with the same glyphs.
- **Events before fights.** When an event's outcome starts a battle, the outcome card now comes first, ending "Steel is drawn" with a **To arms** button; the battle opens after it.

## 2026-11-03 (implementation, Milestone 8bx): options only some parties have

Josh's playtest: **"really engage with all the traits all the gear the jobs"**. Following 8bv's `only` rules:
- **41 events gain a fourth option** offered only when someone in the party fits: a Job (all 14, e.g. the Gambler takes the bone dice's cup, the Tinkerer stops the clockwork guard, the Abjurer wards their breath and dives for the drowned altar), a trait (Sharp, Keen-eyed, Kindly, Devout), a weapon (bow, staff, instrument), armor (plate, a hood), or cursed gear (the thirsting banner's curse and yours cancel). The vote card says why it is there ("Because a Gambler is with you").
- **They are better, not safe.** Most pay more than the event's other options (an item, a property on the subject's gear, a permanent +1, a blessing, full TP), and about half carry a real risk (a fight, an injury roll, a ruined voice). Their outcomes are written to the Job's or the gear's nature, so a party learns what its people are good for.
- `npm run events` lists these rules as "few"; it is a report, not a budget, and more will come with later content.

## 2026-11-03 (implementation, Milestone 8bw): every event outcome does something; small clothes

Josh's playtest: **"Light the old beacon: something answers, nothing happens. Why? Is this even an event? Nothing happened."** and **"this recruit seems nude, may be worth having some small clothes under there."**
- **No empty outcomes.** 110 of the 118 expedition outcomes that had no effects now do something, small and in keeping with the text: a little Sanity lost or eased, a status for the next battle (Haste, Protect, Shell, Regen; Slow, Blind, Marked, Poison, Disease), TP to start the next fight with, HP or MP, a dent or a mend, a little coin or iron, Renown, or a battle that follows you (`fork: {add: [encounter]}`). Walking away stays the safe choice on average, but it is never nothing. Where an outcome split in two, the new weights add up to the old one, so the option's odds against its siblings are unchanged. The text says why the effect happened.
- **Left empty on purpose (8):** the six Idols' "Refuse it" (the Idol's fight follows at once), *Informers' Offer*'s "Send him away" (a secret pick, where nothing happening is the point), and *Last Stair*'s "Go up together" (no one takes the first blow alone). A content test fails on any other empty outcome.
- **Small clothes.** A Scion with no body armor and no shirt is drawn in a plain undershirt (the LPC `tshirt` layer), so nobody walks the Town Map bare.

## 2026-11-03 (implementation, Milestone 8bv): events that reach Jobs, gear and the next battle

Josh's playtest: **"Too many events don't do much, they need more boons and banes, more interesting effects. Really engage with all the traits all the gear the jobs"**, and **"other potential event effects can be minor, full heal, take a little damage, restore mp, start next battle full tp, start next battle with a status ailment, start next battle with a buff"**.
- **New subjects** (§9.4 rules): `scion:job:<job>` (a Scion in that Job), `scion:wields:<base or kind>` and `scion:wears:<base or kind>` (carrying a bow, a shield; wearing plate), `scion:cursed` (in cursed gear). Ties go to the first fielded, as before.
- **Options only some can take** (`only: true`): offered only when someone in the party fits the rule's first choice, so a Magus can read the runes and a Scion in plate can wade in, and nobody is shown a choice that falls on no one. The vote card says why it is there ("Because a Magus is with you"). The rules refuse a vote for a closed option and the bot never picks one.
- **Gear effects** (`gear`): a piece the subject wears (their weapon, their armor, or any) gains a property (a good one, a bad one, a curse, or one by id, never a duplicate or a second of its group), loses a bad property or its curse, is dented (a tier worse until a Forge) or mended, made a tier better, or lost. The outcome card tells each change by the item's name.
- **The next battle:** `tp` starts the subject with that % of full TP (beside the existing `status`, which already takes buffs as well as ailments, `hp` for a heal or a wound, `mp`). Reading: these last one battle, like `status`.
- **The outcome card** (8bu) also tells TP, statuses and gear; an outcome that starts a fight now says so.

## 2026-11-03 (implementation, Milestone 8bu): Guard does something; the Gate and the walls say what they do

Josh's playtest: **"Its still not clear what sorties at the rift gate or walls do."**
- **Guard** (§8.3, "theft, haunting and sabotage events against the House are weakened") was an assignment the rules never read. PROPOSED reading: each Scion or Retired on Guard (2 places) turns aside 25% (`assignments.guardPct`) of the harm an Omen aims at its House: losses of stores, gold and Sanity shrink by that share, and each building ruined or recruit lost is saved at that chance a guard. Harm that falls on every House alike (`to: "all"`) is not stopped at the walls, and nor is a Dark Bargain's bane or a Crisis temptation the House chose itself. The outcome is logged ("House X's guards on the walls turn aside some of the harm"). §11.8's trauma incidents (Knife and Sabotage downgraded by a Guard) are not built yet; they will read the same assignment.
- **The Town Map** now says on the Gate and the walls what each does, not only on hover, and the Gate has a **Sortie picker** (the four Sorties, each with its text, its battles and region, and what it pays). Before, every Sortie was the first on the list.
- **One Sortie a House:** choosing another Sortie for anyone going sends everyone going there, instead of refusing with "Your House's Sortie this Year is …".

## 2026-11-03 (implementation, Milestone 8bt): XP slowed, weapons drawn as themselves, injury dice, a battle that only plays forward, Sprouts that serve their King

Josh's playtest:
- **"Still way too much xp and jp … maybe like 250 JP 150 xp for such an early mission … or give a bonus for people who are underleveled":** a battle won pays 20 XP and 40 JP, and an expedition finished 50 XP and 50 JP, so a five-battle expedition pays 150 XP (a level and a half) and 250 JP. Catch-up XP no longer measures a Scion against the expedition's 3L reference (which doubled every starting Scion's XP); it pays +50% per level a Scion stands below the highest level among those who marched with them, counting at most 3 levels. Reading: the base stays flat across expedition levels for now ("can scale it up later"); at about one expedition a Year plus Sorties and training, a Scion still reaches the 20s by Year 20. Training's reference "normal expedition" (`expeditionXpRef`) is 150 to match.
- **"Masterwork greataxe appears as a greatsword … might need to do a more general check":** the generator's axes, hammers and spears are share-alike only, so the cutter paints them onto permissive layers: the **greataxe** is the staff with a crescent blade and back spike, the **maul** the staff with an iron block, the **hand axe** the mace with its ball cut away for a wedge blade on a wooden haft. 8bs painted the spearhead but left spears drawn with the plain staff; spears now use it. A test walks every weapon base and fails unless it is drawn as its own kind (the only stand-ins: greatsword as longsword, knives as daggers, fists and instruments bare). Spears thrust; axes, greataxes and mauls swing.
- **"Don't let houses select the battle songs … as their house theme music":** the Theme step lists no battle or boss track, and a House that chose one before falls back to its Seat's Settlement theme.
- **"The ancient tree king's sprouts are kinda defending a lot":** a Sprout spawns behind the King, where its melee reaches nobody, so it Defended over half its turns. Sprouts now **Feed the King** (a heal on the most hurt of their side, below 75%, every other turn) and cast **Creeping Root** (a weak ranged earth bolt, 40% to Root for 150 ticks, every other turn), jabbing only when someone is in reach. In twelve simulated fights they Defend 15% of their turns, not 54%.
- **"When prompted for an injury roll the player should have to click the dice … and see the event in real time":** an injury holds the battle on its table, worst to best, with a d20 waiting. The owner's click throws it (another House's Scion's die is thrown for them after a moment); it tumbles, lands, and only then shows the total, the result and what it does, with its sound, and a devastating one shakes the card red. The result was always rolled by the rules; the die only reveals it.
- **"Mousing over the injury in the victory screen should display what it does":** each injury on the ending card shows its text on hover or focus.
- **"Combat flow is kinda clunky, I don't know if we need all this replay old turn stuff" / "it keeps getting stuck on 'Eadric's turn is waiting'":** a fight being fought only plays forward: no step back, pause or slider, just the speed buttons (and "Skip to now" when it is behind). A fight hidden and opened again starts at the turn being fought. Stepping, pausing and replaying stay for watching a finished battle back.
- **"Weird phantom 'sprite lurches forward 3 times into enemy' but no sfx":** in a fight being fought, each new turn arriving rebuilt the turn on screen, which acted its blows out again (the lurch) and cut its sounds. Each turn is now acted out and sounded once. Separately, the playable build ships only each sound's first take, and two in three plays chose a missing take and stayed silent (misses and monsters' blows above all); a missing take now falls back to the first.
- **"Frame loss shooting the fireball for Ember":** a spell's bolt flew in 280 ms; it now flies in 420 ms on a steadier curve with a tail of afterimages.
- **Archers:** a bow or crossbow shoots every blow from where its Scion stands, with the bow's sound, never a melee lunge.
- **The battle screen:** the log sits under the enemies in the left column (the last six turns, numbered); party cards carry their House's arms and lose the "The party" heading; each card shows hit-location Durability as a small figure, whole to broken, with its numbers; the homecoming's Haul wraps instead of clipping.

## 2026-11-03 (implementation, Milestone 8bs): spear, light armor, steady idles, names kept, Omens told on votes

Josh's playtest:
- **"Crude spear very clearly appears to be a staff":** the generator's spears are share-alike only, so the spear stays the simple staff, now with its crook and gem cut away and a steel spearhead painted on (`tools/cut-scions.py`, `spearhead`), frame by frame along the shaft. It is credited as the staff it is made from.
- **"The leather jerkins kinda look like shit, maybe use like coat or other clothing types":** the generator's coats (frock, trench, collared) are share-alike only, so light armor is drawn as clothing: a buttoned long-sleeved **doublet** (the Jerkin, and the Tinkerer's own) or an open **gambeson** (the Vagabond's), both dyed leather brown. The sleeveless leather armor sheet is gone. Before this, leather armor was also tinted with the Job's metal; leathern armor now always takes the leather dye. A Jerkin on a Job already in leathers keeps the Job's.
- **Staff idles "go from pointed up to pointed forward":** the idle rows borrow their second frame from the walk, where a weapon swings level (or, for the mace and dagger, leaves the hand). Every weapon now holds its first idle frame, risen 1 px with the body.
- **"My names and mottos aren't being saved":** a typed name or motto was kept only by the "Keep this name" button, so moving to another tab lost it. It is now kept as soon as the field is left. (A reload during founding still starts founding over: the autosave is per Year.)
- **"I didn't get to see what the plague cart event text was":** a settlement Omen put to the vote now shows its text on the vote card, and says every House votes on it instead of "Proposed by House ." (it has no proposer).

## 2026-11-03 (implementation, Milestone 8br): volunteer cards that hold their stats

- Fixed (Josh's playtest: "unit cards overflowing", on the muster): the battle screen's style for its own stat lines was written for every `.sp-stat` in the game, so once a battle had loaded, each stat box on a person's card (muster, Roster, Readying) turned into a wide row and spilled out of its card. That style now applies only inside the battle panel. A volunteer's card also lays out as portrait beside the name, then the stats, affinities and traits across the whole card, and its six stat boxes may shrink, so nothing spills into the next card at any width.

## 2026-11-03 (implementation, Milestone 8bq): choosing a House's theme, and a wider Seat step

- Built (Josh's playtest: "where do you select your house theme?" and "seat selection UI weirdly narrow"): founding has a sixth tab, **Theme**, listing every track of the game's music (the six Settlement themes first) with its author. Choosing one sets the House's `theme` (§5.9), which plays at once on the founding screen and then whenever that player looks over the Settlement; until a House chooses, its seat's theme plays as before (DECISIONS, Milestone 8 music). Two Houses may share one. The theme is public (`PublicHouse.theme`), like colors and emblem. The Theme tab has no dice: the rules know no track ids, so a reroll would have nothing to draw from, and leaving it unchosen already gives the seat's theme. The Seat step is now a grid of cards across the panel (icon and text side by side, Choose beneath) instead of a narrow column, and its pros and cons are in muted green and red.

## 2026-11-03 (implementation, Milestone 8bp): slate and leather

- Built (Josh's playtest: "more texture to the brown canvasses and red buttons"; then, after an oak grain, "a bit too far to the other extreme, how bout more of a slate gray look with some mild texture, maybe mute the red a bit"): every panel is slate gray, softly mottled with a fine grit, darkened at the edges, with an iron stud at each corner. After "that pattern is like too stretched, make it kinda subtler and higher resolution, maybe just a little bit of crumbling around the edges", the stone is a finer, fainter grain, and each panel's edge is chipped: small irregular bites that break its border line. Then "a bit darker and less contrast between the colors, more muted overall": the whole palette (in `app.css`'s `:root`, so the host's own screens match) is darker and quieter, with dimmer parchment text, a softer gold and darker oxblood; list rows sit only a shade below the slate instead of near-black, and the last brown near-blacks are slate. The host's New campaign, Continue and Import cards (Josh: the "Swear the Pact" screen was "still the old UI") now wear the slate panel and the leather button. The game's panel and line colors move from brown to slate within `.sp`. The red is muted to a darker oxblood (`--blood`, `--blood-hi`), and buttons are pebbled leather with a stitched seam just inside the edge. The textures are SVG noise drawn in the stylesheet, so nothing new ships and nothing needs a credit.

## 2026-11-03 (implementation, Milestone 8bo): darker House events

- Built (Josh's playtest, as 8bn): 14 new House events (pool 7 → 21), each its House's own (Q89). Six need no building: the Founder's Creditor (pay in Gold or in the eldest's blood), the Second Shadow, the Sealed Letter, the Midnight Wedding (a contract with a groom from beyond the Gate), the Tithe of Hair and the Drowned Cousin. Eight come only to a House that has the building they haunt: the Crypt Door, Open (crypt), the Bleeding Altar (chapel), What the Hounds Dug Up (kennels), the Book That Writes Itself (scriptorium), the Patient Who Will Not Die (infirmary), the Knocking Below (mine), Lights from the Gate (watchtower) and the Grain That Screams (farm). So a House's buildings now shape what haunts it.
- Their outcomes mostly fall on one named Scion: the eldest pays the creditor, the youngest is wed, the cleverest reads the book, the strongest breaks through the mine wall, the fastest rides out to the lanterns.

## 2026-11-03 (implementation, Milestone 8bn): darker, stranger town events

- Built (Josh's playtest: "events are too BLAND… dark/sinister/twisted (evil rift)… more mystique, intrigue, horror, strange"; "settlement events repeat far too much"): 16 new settlement events and one follow-up, among them the Bells Ring Backward, the Drowned Procession, the Weeping Wax Saint, the Hollow Census (whose claimed name comes back two Years later as the House event "The Name Answers"), the Rift Tide, the Quiet Plague, the Carrion Market (pay in Gold, or in years of a Scion's life), the Dying Magistrate (secret bribes), the Sleepwalking Children, the Mirror That Runs Late, the Breathing Square, the Red Snow, the Hooded Confessor, the Street That Fell Asleep, the Lamplighters' Dread and the Unmarked Seat. The settlement pool goes from 19 to 35.
- Many of their outcomes fall on one Scion at home (8bm): a Curse, nightmares, doom, a wound, white hair and years of age, a blessing for the brave, and once in a while a Change.
- The first 14 events keep their choices and effects but their texts are rewritten darker (the stranger casts no breath; the bridge's divers find the river bed full of hands); four outcomes gain a mark on a Scion (the cousin's duel can maim, the suitor's match chills the youngest).

## 2026-11-03 (implementation, Milestone 8bm): town events that do not repeat, tell what they did, and can hurt one Scion

- Built (Josh's playtest: "settlement events repeat far too much (stranger at the gate, bridge collapse)", "real consequences", "after an event option resolves, EXPLAIN what it did"):
  - The Omens pass by any town event drawn in the last 6 Years (`TUNING.omens.fresh`) while another is eligible: settlement events and Crises by id, House events per House. Consequences queued on the timeline still come when due.
  - Each outcome of a town event, a secret event's "none" or "all" result, and each Crisis band leaves an account of what it changed: the choice, who made it, the outcome text, and every change in plain words (Accord or Unrest, Doom, buildings damaged, recruits gained or gone, Gold and stores, a Scion's Sanity, injuries, traits, age, death). The Decisions panel shows this Year's and last Year's under "What came of the Omens". As on the expedition card, Gold, stores, Sanity and traits are the House's own; a House event's whole account is its House's alone (Q89). Not saved.
  - A town outcome can fall on one Scion at home (`scion` on a town effect): picked at random, or the eldest, youngest, most or least seasoned, sanest, maddest, or highest or lowest in a stat. It can roll an injury (which can kill: "dies at home"), bring a Curse or a trait, a blessing, a Change, a stat or growth change, XP or JP, Sanity, or add years of age. It runs the same code as the expedition's effects.
- Reading: Retired Scions count as "at home" and may be picked; recruits never are (a recruit's loss stays `recruits_lost`).

## 2026-11-03 (implementation, Milestone 8bl): Job icons and the paper doll in Readying

- Built (Josh's playtest: "clickable per-Job icons for ability learning", "paper doll gear screen"):
  - Readying shows every Job as its icon, with the Scion's JP in it, "Mastered", or "Locked". Clicking one lists that Job's actives and passives, what each does and costs, and which are known.
  - In the current Job, abilities are bought there as before. Any other Job the Scion may take offers "Take Job" (learning stays in the primary Job, as §12 has it). A locked one says what opens it ("400 JP as a Soldier and 400 JP as a Knight"). This replaces the Job dropdown.
  - Gear is a paper doll: the Scion drawn large, wearing what they wear, with head, body, hands and legs down the left and main hand, off hand and two accessories down the right. Each slot keeps its "Take off" and "Wear…" controls.

## 2026-11-03 (implementation, Milestone 8bk): battle backdrops, a quieter palette, labelled bars

- Built (Josh's playtest: "backgrounds needed (scene looks flat)", "still too vibrant", "label character bars"):
  - Every battle stands under 32 Gothic's moonlit sky, tinted to its region: a blood moon over the Pit, a sickly green one over the Hollow Wood, a pale one over the Deep Cold. Under the two planes lies the region's ground, a floor strip from Ultimate Fantasy's terrain (grass, grave dirt, swamp water, lava, flagstones, sand and so on), laid in perspective and darkened under a haze.
  - `tools/cut-backdrops.py` cuts these from the Oryx megapack into `public/sprites/sovereign-pact/backdrops/`. Only the 13 cuts ship, never the sheets (credited already in CREDITS.md and on the Credits screen).
- Bars: each one in the side panels now has its label (HP, MP, TP, San, Dur), its numbers, and a hover line saying what it measures. HP, MP, TP and Sanity are muted to darker greens, blues, ambers and plums; the purple glow between the planes is nearly gone.
- Reading: a battle with no region (a Sortie, a settlement fight) takes the Barrows' plain night sky and no ground.

## 2026-11-03 (implementation, Milestone 8bj): the expedition in columns

- Fixed (Josh's playtest: the satchel and the haul as columns): on the expedition screen the road's panel shared a row with the formation grid, which took the whole width and squeezed the road into a sliver. The formation now keeps to a narrow column on the right.
- The road's panel shows three columns under the chain: the party (Leader's crown, level, an HP bar, and "HP now/max" once hurt), the satchel (each consumable with its count, its use on hover, and the buttons to open what may be opened), and the haul (each item by its blind name, each material with its amount, "lost if the party falls").

## 2026-11-03 (implementation, Milestone 8bi): the market opens in Year 1, and Houses can sell

- Found (Josh's playtest: "not enough chances to spend money, buy gear, consumables etc, very little decision making"): in a bot campaign no shop was ever built. The shops were all Commons projects behind the Great Market, and the Commons' tithe never paid for one, so for 20 Years Gold had nothing to buy but promotions and buildings.
- Changed (SPEC §8.6 said every shop is a Commons project): the Armorer, the Weaponsmith and the Apothecary stand from Year 1 at stock tier 1 (`TUNING.shops.openAtStart`). The Great Market (and its +10 Gold a Year), the Curio Dealer, the Beastmonger and the Fence are still projects, and stock tiers still rise only through expedition finds. So a House can buy Common and Fine gear and the basic tonics, salves and draughts from the first Settlement.
- Built (SPEC §8.4 lists "selling loot" as a Gold source but no rule existed): a House may sell any item in its stash to the shops for 35% of its list price, or 50% with a Fence built. Cursed things fetch nothing. The other way to sell, a House's own sealed-bid lot, is unchanged.
- Bots now buy the best shop piece that betters one of their Scions' gear while they keep 15 Gold, and they sell stash gear no Scion would wear. All of these numbers are first pass, in `tuning.ts`.

## 2026-11-03 (implementation, Milestone 8bh): the outcome card, and naming your own Scion

- Built (Josh's playtest: "these events feel like nothing, did he actually become younger?"): once an event lands, every House gets an outcome card. It shows the choice, who it fell on, the outcome's text, and each change it made: HP, injuries, deaths, the Changed, levels, Sanity, MP, XP, JP, age, traits, growth, Gold, stores, consumables, items and the haul. An outcome that starts a battle finishes its card after the battle.
- Reading (hidden information, SPEC §15.7): wounds, injuries, deaths, Changes, levels and the haul are open to every House, as the battle and the log already show them. Sanity, MP, XP, JP, age, traits, growth and a House's own Gold, stores, consumables and items are told only to that House (view.ts filters them). This follows the existing rule that a House's purse and its Scions' inner workings are its own.
- Built (Josh: "by default we should just be able to per player nominate our pawns, and if we don't choose, the game should auto resolve it"): when a choice asks someone to step up (`scion:highest:…`, `scion:random`), each House voting for it may name one of its own marching Scions. The Leader's House's nominee goes first if it voted for the winning choice, then the first other House's that did. With nobody named, the rule decides, and the vote shows whom it will fall on.
- Reading: where the otherworld itself singles someone out (the most laden Scion in a cave-in, the Changed, the one who has killed least, a Tarot or a trait, the injured), the rule stands and nobody can be named. This is Josh's own cave-in example, and it keeps the event rules logical (his ruling of 2026-11-02). `leader` options fall on the Leader. `each_scion` and secret events already let each House pick for its own.

## 2026-11-03 (implementation, Milestone 8bg): the camp, with banter

- Built (Josh's playtest: "the party at a fire, with banter"): at a Camp node the party sits around a fire and talks before it rests. A scene is drawn from `content/banter.json` (75 to start) whose conditions fit: one Scion alone, a hurt or shaken speaker, the fallen or the Lost of this expedition named, the boss next, the first camp, two Houses at odds or one House together, a mandatory road, the speaker's Job, age or years of service, and the region. Scenes with more conditions are likelier; none repeats within an expedition. The lines play one at a time over the fire; the camp's rest (unchanged) follows.
- Reading: the talk is public, like the log. Speakers are drawn from the Scions still marching; the House a speaker is "of" is the House fielding them.

## 2026-11-03 (implementation, Milestone 8bf): slain bosses stay dead; nine bosses for the early regions

- Built (Josh's playtest: the Tree King twice, the only boss he had met): a pool boss killed once (it is in the bestiary's kills) is never drawn again; one that fled may come back. Nine new bosses fill the early levels of nine regions: the Pale Sire (Beast Lands 3–4), the Blight-Cap (Hollow Wood 4–5), the Sahagin Chief (Drowned Marches 2–3), the Wight King (Barrows 2–3), the Rime Queen (Deep Cold 3–4), the Foundry Warden (Forge Ruins 3–4), the Hallway Giant (Faceless City 3–4), the Apostate Bishop (Apostate Court 2–3) and the Chained Marquis (Pit 4–5). Every one of those regions now has a boss within reach of its first level.
- Reading: with every boss near a card's level slain, the card ends as before, in a fight a level above the card's.
- Tuning: against bots at party level 3L, fresh, they win 3–10 fights in 12, the same spread as the Tree King, Scylla and the Vampire Queen. Sprites are Pixel Material Studio cuts like the rest (the pack's credit line covers them).

## 2026-11-03 (implementation, Milestone 8be): the homecoming

- Built (Josh's playtest: a lone House saw no treasure, XP or JP after beating the Tree King): when the party is home, a card shows each Scion who went with their level before and after, the XP and JP the expedition gave (battles, events and the homecoming award together), new injuries, and who fell or was Lost; then what each House took from the haul. The haul was always claimed; it was only never shown.
- Reading: the account is public, like the log that already told all of it. It is not saved (a checkpoint is the next Settlement Phase's start), and it opens once per expedition on each screen; the last one closed is remembered in the browser.

## 2026-11-03 (implementation, Milestone 8bd): the Minstrel's and Tinkerer's last abilities

- Built: Carrying Voice, Crescendo, Finale; Shrapnel Mine, Jury-Rig and Pack Rat. With them no ability in any Job is left unbuilt.
- Reading: Carrying Voice's "songs reach the Deaf" lets a song reach a Deaf ally at half strength, not full: deafness still costs something.
- Reading: Crescendo swells each layer once, by half again (`tuning.combat.minstrel`), after it has played 300 ticks; a new song in that layer starts the count again.
- Reading: Finale is an action the passive grants while all three layers sound: 100 TP, a power-2 magic blow on every foe that scales with Sagacity, and it ends the songs.
- Reading: Shrapnel Mine is aimed at a foe; it bursts in a 3×3 around the first foe to take a turn after it is laid.
- Reading: Jury-Rig's "magic consumable" is one of the battle consumables listed in `tuning.combat.tinkerer.rigItems`, made from 3 Components into the satchel and kept after the battle like a stolen one.
- Reading: Pack Rat keeps one Component across the expedition's battles: the first one a Tinkerer still holds when a battle ends.

## 2026-11-03 (implementation, Milestone 8bc): Siphon, Nova, Elemental Mastery, Second Breath, Hybrid, Ward-Sense

- Built: Siphon (20% of max HP paid, 1.5 MP back per HP), Nova, Elemental Mastery, Second Breath, Hybrid and Ward-Sense. Bots Siphon only above 60% HP with under 20 MP.
- Reading: Nova's "element of choice" is chosen for the caster when it lands: the element its targets fear most (the battle screen has no element picker, and a Magus would pick that one).
- Reading: Elemental Mastery's "pick an element" is the Magus's birth House element (§5.3), or, for a House without one, the element most of their own spells carry.
- Reading: Hybrid's "Form aura" is the Form's passive, as Graft gives it to an ally; it stays on the Alterer for 100 ticks after Revert.
- Reading: Ward-Sense shows the ticks left on each enemy's timed buffs, next to the buff's name on the battle screen.

## 2026-11-02 (implementation, Milestone 8bb): the Soothsayer's and Gambler's last abilities

- Built: Ancestor's Shield, Commune, Lifeline (rolled each time an ally within 2 cells falls, until it works once), Calming Presence; Cheat Death (every injury roll twice, the better kept), Last Chip (power ×(1 + 1.5 × the share of HP lost), so up to 2.5×) and Fortune Favors.
- Reading: Commune's reveal is a battle-long "read" on every enemy: hovering or aiming at one shows its weak point and the elements it resists or fears, and every charge it begins is shown as telegraphed (its target cells light up). Enemy HP was already shown.
- Reading: Fortune Favors' "lean 10% toward the best outcome" is a 10% chance (`tuning.combat.gambler.fortunePct`) that an expedition event with a Gambler among its subjects takes the outcome best for them (gains count up, harms down, injuries, Curses and being Lost most) instead of rolling.

## 2026-11-02 (implementation, Milestone 8ba): the Vagabond's last seven abilities

- Built: Steal, Shadow Lunge, Dirty Trick (Stun, Blind, Disarm or 30 Readiness damage, one at random, never missing but resisted as usual), Vanish, Pickpocket the Reaper, Knife Flurry and Sixth Sense.
- Reading: Steal takes the target's newest buff (not a Shield); a foe with none may yield a consumable, a Guile % chance once a foe: one of the cheap battle consumables a shop sells from the start, into the satchel at once and kept after the battle as the thief's House's.
- Reading: Shadow Lunge "moves into the enemy's reach": the Vagabond darts to the Front of their row, strikes any standing foe like a lurker's leap, and stands Exposed (any foe's melee reaches them) until their next turn. Exposed now works both ways.
- Reading: Vanish's Hiding lasts until the Vagabond acts (a Wait or Defend keeps it); the next Backstab is +50%.
- Reading: Pickpocket the Reaper gives the CT to the most hurt ally standing (the Vagabond if alone); a boss gives half, like Readiness damage.
- Reading: Sixth Sense's "cannot be surprised" means the party is never caught by an ambush (no one starts behind), and "traps revealed" means the hidden traps on the party's grid are shown from the start.

## 2026-11-02 (implementation, Milestone 8az): the Soldier's last seven abilities

- Built: Brace (a Defend, and Knockdown immunity until the next turn), Charge! (runs to the Front of the Soldier's own row, stopping at whoever stands in the way, then strikes from there; it picks its target from where the run ends), Throw Weapon, Last Stand (+30% damage, a free Defend at the start of each turn, no healing, 300 ticks), Skullsplitter, Grizzled (Head, Body, Arms and Legs rolls; not Sanity's) and Veteran.
- Reading: Throw Weapon's "it lands on the target cell" is the lob's landing, not a lost weapon: the throw reaches any foe whatever the weapon's reach, and the Soldier keeps fighting with it.
- Reading: Veteran's "bad event outcome" is any expedition event effect that harms that Scion (lost HP, Sanity, MP or Durability, an injury, a Curse, a stat lost, being Lost). The shrug, once an expedition, skips that effect for them only, and the log says so.
- Bots Brace and take their Last Stand only below half HP.

## 2026-11-02 (implementation, Milestone 8ay): the Knight's last nine abilities

- Josh: "there are also a ton of abilities you didn't bother to implement". The Knight's nine are built: Interpose (a foe's hits on that ally, area ones too, strike the Knight until the Knight's next turn), Riposte, Rescue (only a one-cell ally in the Knight's own row), Stand Fast (immune to Knockdown, Fear and Readiness damage), Valor (each physical ailment is rolled apiece), Commanding Presence (the best Knight in the column lends, not each), Shieldbearer, Heavy Step, Bodyguard (allies beside the Knight among the foe's choices).
- Reading: Riposte as written ("counter-attacks Stun on a crit") gave a 60 CT stance nothing to do for a Knight without counters, so the stance also adds 20% counter chance, its own (it stacks with En Garde's).
- Bots: Interpose and Rescue wait for an ally under half HP, and no bot casts a self-ward or stance that is already up.
- A Scion who has learned all of a Job's abilities has mastered it, so the Knight can now be mastered.

## 2026-11-02 (implementation, Milestone 8ax): enemies hit harder

- Josh: "bad guys are not threatening enough, i feel like they don't even attack". A probe of the campaign's battles found enemies act on about 90% of their turns, so the trouble was their damage: a party lost only 12-16% of its HP in an early battle.
- Reading: the early-level soften (`tuning.enemies.soften`) now thins enemy HP only; their damage has its own, gentler curve (`softenAtk`, 0.95 at level 1 then full), and every enemy's damage is multiplied by `atkMult` 1.15. An early battle now costs the party about a fifth of its HP, a level-6 one nearly a third, and HP carries between an expedition's battles.

## 2026-11-02 (implementation, Milestone 8aw): a pause before each battle, an ending after it, the turn order, and command sets

- Josh: "there should also be pauses before battle, if you have a battle, with some flavor text". A battle opens on a card: the region, the boss or the encounter, an omen (six per region, in `pools.json` `omens`, chosen by the battle's seed) and what waits; it lasts five seconds or until a key or "To arms".
- Josh: "After you win a battle, there should be some celebration or a transition back". A battle ends on a card: Victory (or "The party falls" / "withdraws"), how many foes lie dead, each Scion's HP or Down or Dead and the injuries they took, then Continue or Watch it again. A battle fought on screen reopens on its ending instead of cutting away.
- Josh: "there should be a turn order clock". A strip over the field shows the next eight turns: a fight in progress sends the turn forecast (§10.4, public: CT and Speed are known), a battle watched back reads its own turns; a charged spell landing is marked.
- Josh did not know what "replay 1× 2× 4× skip to the end" were. They are labelled "Playback" ("Watch back" in a live fight), each with a tooltip; in a live fight the last is "Skip to now".
- Josh: "would like to be able to see what abilities do in combat", "the red vs brown highlighting for buttons feels a bit arbitrary", and "should have a sub menu for each job's commands". Every action has the same look (items edged green, plain actions dimmer); pointing at one shows its cost and what it does under the buttons. A Job's abilities sit under its command set's name (Warfare, Sorcery…), items under Items; Attack, Move, Defend and the gambit choices stay at the top.

## 2026-11-02 (implementation, Milestone 8av): blows land with weight; whose turn and what you aim at are plain

- Josh: the sprites "stay paused on the last animation frame"; swings need "more oomph... maybe in the dead area in the middle"; Ember had "virtually no animation" though he wants "tons of animations, color distortions". A Scion now swings once and returns to the ready. Every blow is drawn as a strike (`BattleFx.tsx`): the attacker winds up and dashes into the gap (melee deep, ranged and spells a step), speed lines cross the gap, the target takes a slash, a bolt or an element-colored orb and burst, flashes white for a beat (the hit-stop), splits red and cyan and is knocked back; criticals and spells shake the field, criticals redden the screen's edges, and each spell washes the whole screen in its element (fire scorches, water chills, dark inverts, holy blinds). Numbers pop as the blow lands. Several actions in one turn land one after another. A turn lasts 1.3 s at 1× (was 0.9 s), longer when it holds several blows. All of it is off under reduced motion.
- Josh: "unclear to me who's turn it is, who i'm targeting". Your turn is a banner ("Osric's turn. What do they do?"; "Osric: Frost Lance. Choose a target"); a gold marker bobs over whoever acts; while aiming, what cannot be chosen dims, what can is bracketed, the cursor's target turns red with its name and HP, and hovering moves the cursor. The command bar stays at the bottom of the screen. An area choice lights every cell it will cover from the cursor (Josh: "it should highlight where it will affect"); the turn's choices now carry the area's shape.
- Josh: "need way more detail on this injury roll". The card says why it was rolled (whose legs gave way), the die, what was added and the total, the whole table worst to best with where the roll fell, and the result's name and effect. It stays four turns' length.
- Josh: "700 jp for one mission" was absurd. JP per battle won 100 → 50 and per expedition 300 → 150 (SPEC §12.1).
- Old Scar looked like "a little kawaii mouse": the wild boar's sprite pointed at the pack's hamster. It is now the pack's wild boar; no other enemy sprite was mismatched.

## 2026-11-02 (implementation, Milestone 8au): Crisis refunds, Year assignments explained, a prompt before sealing

- Josh: "for crisis, if more than the max is pledged everyone should get a proportional refund". When the Houses pledge more of a resource than the Need, the excess goes back to each House in proportion to what it pledged (whole units: floors first, leftovers to the largest remainders, then the lower House). Renown for giving counts only what the city used. SPEC §3.5 step 2 notes it.
- Josh asked for tooltips on where people can be posted (Rift Gate, walls...) and a prompt when someone is left without a post. Each place on the Town Map says on hover what a person does there. People with no post this Year sit in their own tray, "Not yet assigned" (they were drawn as resting; they idle, at +10% Sanity, which is not the same). Sealing a Year with Scions still unassigned asks first, naming them; "Seal anyway" goes on.

## 2026-11-02 (implementation, Milestone 8at): character cards show the stats a battle reads

- Josh: "its appears the stats and traits aren't applied on the character card... she has 10 speed despite the fleet trait", and asked for an icon per stat, a description on hover, Tarot symbols and elemental affinities on the card. The card now shows each stat as a battle reads it: the rolled base in the primary Job, then every flat and percent bonus (birth House, traits, Change, Tarot, lasting injuries, the Job's innate passive, worn gear; and, for the viewer's own people, masteries and chosen passives). Hovering a stat says what it does and lists each bonus (`stats.ts`). Speed in battle already took Fleet; only the card was wrong.
- Hidden information: rivals' Scions show their effective stats (their traits and Tarot are public), but never their chosen passives or masteries. A recruit's or volunteer's effective stats show only at Insight 3, where all its traits and its Tarot are visible.
- Affinities: six element symbols with the number (+ takes less, − takes more), each listing born affinity and wards.
- Fix found on the way: an injury's Might percent was applied twice in battle (when the unit was built and again where damage is dealt); it is now applied once, where damage is dealt.
- Sprites: a Hood item no longer replaces a caster's own hat (the Magus and Vagabond looked alike). Casters in chain mail (a Hauberk on a Soothsayer) wear their House's vestment over it.

## 2026-11-02 (implementation, Milestone 8as): Scions dress with flair from their Job's wardrobe

- Josh: "There's also a ton of helmets etc and other head wear other jobs can use" and "Use a lot of the sprite generator stuff when possible... Would like for sprites to have a little flair, even when respecting the house colors". `tools/cut-scions.py` now also cuts every attribution-only helmet in the LPC generator (20; the two horned helmets are share-alike only and stay out), plumes, crests, horns and wings, tabards, belts and sashes, pauldrons and mantles, plate arms, bracers, cuffs, gloves, neckwear and amulets, eyepatch, glasses and a mask, more hats (wizard hats with trim, caps with feathers, tricornes, a bicorne, headbands) and a tattered cape and a cape trim: 185 sheets, each credited in the manifest as before.
- Each Job lists a wardrobe; where a slot lists several pieces, each Scion is given one, by their id, the same every time. Two Knights of one House wear its colors but not the same helm.
- Colors: cloth in the House's colors (cape, tabard, plumes, sashes in the first, shirts and hats in the second, trims and feathers in the other), leather belts in leather, armor in its Job's metal (Knights steel or silver, Ravagers iron or bronze, Tinkerers brass or copper).
- A plume or horns sit only on a helmet; a Helm item keeps the helmet the Job already wears; out of their Job's armor a Scion also loses its plate arms and metal shoulders.
- The browser build that hosts the game as a single page reads the sheets from one file (`window.__spScions`), since that host serves at most 511 files; the game itself loads each sheet as before.

## 2026-11-02 (implementation, Milestone 8ar): enemies hit harder; bots should nearly always lose

- Josh: "the enemies are pathetically weak", "the game should be pretty hard or else there's no point", and "the game is probably almost impossible for bots who have no tactics, no character building and no strategy". With HP now carrying between an expedition's battles (8ao), `tuning.enemies.soften` rises from 50–80% of full strength at expedition levels 1–10 to 70%, 75%, 80%, 85%, 90% and 95% at levels 1–6, and full strength from level 7.
- What the campaign sim shows (6 campaigns of 2 bot Houses): before, bots won about 1 in 6 with HP carrying and about 6 in 10 without; now 0 of 6, with 4 of 17 mandatory expeditions won, the city overwhelmed in Years 15–18. A tried 80–95% setting made bots lose every mandatory expedition but one, which leaves no room for a player's tactics to show; this middle setting is the first pass, a knob to turn after Josh plays it.
- The Idol payout test now fights its Idol at half strength: it checks what a win pays, not how hard an Idol is.

## 2026-11-02 (implementation, Milestone 8aq): every expedition event's options make sense of who they fall on

- Josh: "These sorts of events should be logical, or provide a reason. A narrow crack requiring someone carrying the most makes no sense." All 556 expedition events were read for whether each option's rule (who it happens to) follows from what the option says. 86 were fixed: the rule changed to the Scion the fiction points at (the sharpest eye spots the mark, the bravest grabs the crown), or the text now gives the reason (the narrow crack: squeeze through gear and all, and whoever carries the most is the one who sticks). Labels now name who steps up where it is not obvious ("The strongest lifts it").
- No numbers changed, and no event's outcomes, only who they fall on and the words that say why.

## 2026-11-02 (implementation, Milestone 8ap): Pugilist combos by hand; House arms on the battle grid

- Josh: "The pugilist is supposed to make combos but I'm just doing one attack?" Gambits already chained combos (§12.2); a turn by hand now offers "Build a combo" too. The player adds moves one after another, each paying its TP (plus the repeat cost for a move used again), sees what is left, can undo, and strikes. Finishers show what they need first and stay shut until the chain fits them. The rules check the chain again when it arrives (`do: "combo"`), so the screen only helps.
- The view lists the combo moves on a Pugilist's turn (`turn.combo`): each move's TP, MP, tag, finisher pattern, whether it strikes a foe, and why it can't go (MP, silence).
- Josh: "maybe a micro house icon on the battle grid so you can tell who belongs to who". Each Scion's cell on the battle grid, and each post in the formation, carries a small copy of their House's arms.

## 2026-11-02 (implementation, Milestone 8ao): HP carries through an expedition; Pugilists wear a kerchief

- Josh: "TP should reset per battle, and HP damage and MP should persist; that's the point of the event battles, to soften you up for the main boss." MP already carried and TP already starts each battle at 0. HP was refilled before every battle; now it carries.
- What a battle leaves is kept as `carry[id].hurt` (HP missing), so a level-up mid-expedition raises the cap without healing. A Down Scion who gets up after a win carries the get-up HP (10%). Never below 1 HP.
- Mending: a Camp gives back `tuning.journey.camp.hpPct` (35%, first pass) of max HP, Pilgrim's Bread fills HP and MP (§13.7 as written), and an event's `hp` effect (new, % of max HP, + or −) can hurt or heal. Home mends all, because the carry ends with the expedition.
- Bots: a Scion under `tuning.journey.botRetreatHp` (30%) counts as badly hurt in the bot Leader's turn-back rule, and the bot breaks bread when HP is low.
- The view shows `hp: [now, max]` on a hurt Scion during an expedition. The formation draws a bar and reads it out.
- Josh: "kerchief makes more sense than hood for pugilist head wear, hood is more vagabond style". So the Pugilist's outfit has the LPC bandana (kerchief), the Vagabond's has the hood, and a Hood item worn by a Pugilist is drawn as the kerchief.
- Josh: "the game should be pretty hard or else there's no point", and bots "with no tactics, no character building and no strategy" should find it almost impossible. The enemy pass tunes toward bots losing nearly every campaign.

## 2026-11-02 (implementation, Milestone 8am): Scion melee is lenient about rows

- Josh: "Need more leniency on targeting melee and stuff like that." Before this, a Scion's sword reached only the front-most foe in its own row, so a Scion one row off from every foe had nothing to swing at.
- Josh, a few minutes later: "Most front rank units should be able to target front rank enemies, and maybe middle or back rank enemies if not blocked; we don't want melee to be too weak."
- So Scion melee reaches the front-most foe of every row: any foe with nothing standing in front of it, whichever row the Scion stands in.
- Column rules stay as they were: Middle reaches only E1–E2, and Back needs a reach weapon.
- Enemy melee keeps the strict rule (§10.3), so the change helps the players and does not make enemies hit harder.
- Knobs: `tuning.combat.scionMelee` `{ rowReach: 7, nearestIfNone: true }`, where 7 means every row. A smaller `rowReach` gives the nearby-rows version. SPEC §10.3 updated.

## 2026-11-02 (implementation, Milestone 8al): hair under headwear, and a headwear switch

- Josh asked for a headwear toggle, and for hair to be drawn under headwear so it sometimes shows.
- Reading taken: the toggle is per person, in the Restyle panel. It is a `headwear` choice (`worn` or `off`) in the same `restyle` move and tag scheme as 8ak, so different people can go bareheaded or not.
- Hair and beards are now drawn under every hat, hood and helm, then cut to the headwear's outline, frame by frame (`underHat` in ScionSprite.tsx):
  - Hair inside the outline stays. The headwear covers it, except where it shows through an opening: a fringe in a hood or a coif's face.
  - Hair below the headwear stays: long hair under a helm, brim or cap.
  - Hair poking out above or beside it is cut away.
- The restyle panel no longer bares the head on its own; the switch does that now.
- Fixed with it: the Minstrel's cavalier cap had been cut as its feather alone. `tools/cut-scions.py` now takes several definitions for one option and cuts the cap (OGA-BY 3.0; bluecarrot16 and JaidynReiman, already credited) under the feather.

## 2026-11-02 (implementation, Milestone 8ak): restyling hair and beard

- I'd promised Josh a look editor on each person's card. §5.8 says the player can "restyle hair, beard, and clothes freely", while body features "stay as rolled or granted". So the editor offers hair style, hair color and beard. Skin does not change.
- Clothes already follow the Job and the gear a Scion wears (8aj), so there is no separate clothes picker.
- New move `restyle {person, hair?, hair_color?, beard?}`:
  - Each choice comes from a list in `style.ts`.
  - "" goes back to the born look.
  - It is free, allowed in any phase, and limited to the House's own people.
  - The Lost cannot be restyled, and neither can a Changed body, whose look is its Change's.
- Beards are for men only, because the LPC beard layers are drawn on the male frame.
- Choices are stored as `key=value` tags in `Person.look`. They need no new save field, and a Change sets them aside with the rest of the old look.
- On the card, each choice is a ◀ name ▶ stepper, and "As they were born" resets all three. While the panel is open, the portrait drops hat or hood so the hair shows.

## 2026-11-02 (implementation, Milestone 8aj): sprites wear the Scion's gear

- I'd told Josh "the weapon they actually have equipped shows in their hands." A Scion's sprite is now drawn from what they wear, laid over their Job's outfit:
  - **Weapon:** from the main hand, or the off hand when that holds the only weapon. Mapping:
    - sword: arming sword
    - greatsword and greataxe: longsword
    - axe, mace and maul: mace
    - spear and staff: staff
    - knife and throwing knives: dagger
    - bow and crossbow: as themselves
    - knuckles and instrument: bare hands
  - **Shield:** buckler is round, heater shield is heater, tower shield is scutum.
  - **Head:** hood is hood, coif is a mail coif (hides the hair), helm is a nasal helm. With nothing on the head, the Job's hat stays.
  - **Body:** jerkin is leather, hauberk is chainmail, plate is plate. With nothing on the body, there's no armor.
- Reading: the LPC set has no attribution-only axe or spear, so axes are drawn as maces and spears as staves until one is drawn for us. The attack animation follows the weapon drawn.
- Metal pieces keep their own colors; cloth hats, capes and shields take the House colors as before.
- Newly cut: longsword, mace, round and tower (scutum) shields, mail coif, nasal helm. The cutter now keeps the middle 128 px of 192 px "oversize" swings. Three more authors are credited.
- Recruits and volunteers are still drawn in plain clothes.

## 2026-11-02 (implementation, Milestone 8ai): each Seat's district has its own layout

- Josh: "Maybe different configurations for buildings locations." On the Town Map, each Seat's district is now a small grid of its own, with three kinds of cell:
  - **The hall:** the Seat's silhouette and name, where resting Scions stand.
  - **Building plots:** buildings fill them in content order. Empty plots show as faint foundations.
  - **Scenery** that gives each Seat its shape:

| Seat | Layout |
|---|---|
| Keep | A walled yard |
| Chateau | Gardens |
| Manor | Fields |
| Abbey | Graves |
| Spire | One tall tower above rocks |
| Catacomb Hall | Its hall sunk at the bottom among graves |
| Longhall | A wide hall and trees |
| Harbor House | A quay above water |

- A House that outgrows its plots gets plain rows added below.
- The layouts are client data (`seatLayouts.ts`, one string per row), so the Oryx tiles can replace the drawn cells later without changing them.

## 2026-11-02 (Milestone 8ah): Seats get an advantage and a drawback — Josh

- Josh: "make a silhouette and building locations and other pros cons to each type of household, be it keep spire etc." This replaces the batch 1 decision that Seats are purely cosmetic (SPEC §5.5 updated).
- Each Seat now has one advantage and one drawback, as content in `seats.json`: a head-start building or recruit, `economy` knobs and battle `mods`, read the same way as a House trait's.
  - The advantages come from the old "former perk idea" column.
  - The drawbacks are first pass, my proposal, listed in SPEC §5.5.
  - One new knob: `retiredUpkeepPct` (Catacomb Hall).
- The House designer's Seat step shows each Seat's silhouette, advantage and drawback.
- `calm()` in the test helpers now also seats every House on a Seat with no effect ("plain") and clears the head-start buildings, so tests that count Gold and stores exactly are unchanged.
- Next: each Seat's own layout of building plots on the Town Map (Josh: "different configurations for buildings locations").

## 2026-11-02 (implementation, Milestone 8ag): the formation

- Josh: "let us deploy our units in formation where they start battles." SPEC §10.12 step 1 ("placed on the grid from a saved formation, editable in town") is now built.
- **Setting a place:** each Scion can be given a place on the party's 3×8 grid (Front, Middle, Back × 8 rows) by their own House, with the move `post`. The place is kept on the Scion between expeditions.
  - Posting a Scion onto a cell one of your own already holds swaps the two.
  - Posting with no cell clears the place, and the Scion stands by their Job again.
  - A place can be set any time except during founding or mid-battle.
- **When a battle opens:** each Scion stands at their place. If two Houses want the same cell, the Scion who comes first in the party gets it. A Scion with no place, or who loses the cell, stands in their Job's column in the first free row, as before.
  - Bots never set places, so their battles and the campaign sim are unchanged.
- **On screen:** the grid is drawn the way the battle shows it, with the foe to the left.
  - In town it sits under Your people, showing your own Scions.
  - On the expedition it sits beside the road, showing the whole party (your own Scions only, before you field them).
  - Pick one of yours, then a cell.
- Not built yet: SPEC's ambushed parties deploying at random.

## 2026-11-02 (implementation, Milestone 8af): one screen at a time

- Josh: the expedition should be its own screen with no settlement panels. On desktop the long single page buried House creation and the map, so the client now shows one screen per part of the Year.
  - **Founding:** a "Found your House" bar and the House designer with the oath, then the muster. No Year bar, score table or map until the first Year begins.
  - **The town** (Omens, Settlement, Reckoning): a bar across the top with the Year, Accord, Doom, your Gold and Grain, the Commons and Seal the Year. Below it the timeline, then the Town Map, with Decisions and the chronicle beside it. The other panels sit in tabs under the map: the Rift Gate, Your people, Readying, Building, Market, Deals, the Houses (Ambition, scores, rivals' Scions) and Battles. The last tab opened is remembered on that device.
  - **The expedition:** the same top bar, then your orders (field, Leader, press on, events, the draft), with the road and the party beneath. The battles and the chronicle sit beside them. Nothing from the town shows.
  - **Battles** open over whichever screen is showing, as before.
- Music, accessibility and credits moved into a Settings menu in the top bar.

## 2026-11-02 (implementation, Milestone 8ae): recruits work on their own, off the Town Map

- Josh picked "Off the map, they work on their own" for where recruits should go.
  - Recruits no longer appear as chits on the Town Map, which now shows only Scions and the Retired.
  - A recruit nobody gave a task works any producer (Farm, Lumber Camp, Quarry, Mine) that has a free hand at the Reckoning. Producers are taken in the order the House built them, recruits in roster order. This lasts for that Reckoning only, so a Scion placed on a producer next Year still finds the slot free.
  - When no producer has a free hand, the recruit rests at the idle rate, as before.
- Each recruit's card says what they're doing ("Working the Quarry on their own", "No free work: resting"). Three buttons set them to Work (on their own), Train or Rest; Train and Rest stay until changed.
- Bots already sent recruits to the producers, so nothing changes for them.

## 2026-11-02 (implementation, Milestone 8ad): Scions act out what they do in battle

- A Scion's animation now follows the ability they use, not only their weapon.
  - Spells, heals and songs are cast.
  - Ranged attacks are shot with a bow or crossbow, or thrown with a hand thrust.
  - Melee blows are slashed with a blade or thrust with a staff or a fist.
- Melee blows also step toward the foe and back.
- Josh: "Maybe do the chanting animation while they charge stuff." While a spell charges, the Scion chants: their raised-hands frames sway back and forth, with a slow violet glow, until the spell lands or is broken.
- Moving, defending and waiting leave them at the ready.

## 2026-11-02 (implementation, Milestone 8ac): Scions drawn from LPC sprite pieces

- Josh: "you assemble the sprites from the pieces." Every Scion, volunteer and recruit is now stacked at run time from LPC layers: body, head, hair, beard, clothes, armor, cape, hat, weapon and shield.
  - The look comes from who they are. Skin, hair style, hair color and beard are hashed from the person's id. Their sex picks the body, and age 55 and over gives an elderly head and gray or white hair. Nothing is stored and no RNG is drawn, so the rules and saves don't change.
  - Their Job picks the outfit and weapon (Knight plate, sword and shield; Magus wizard hat and staff; Vagabond hood and dagger; and so on). Advanced Jobs wear the nearest base Job's outfit for now. A recruit wears plain clothes.
  - Cape, shield and hat take the House's first color, and the shirt takes its second.
- They show up as a bust on every person and volunteer card, as a head with a Job badge on the Town Map's chits, and full size in battle. In battle they face the enemy, play their attack when they act, and fall when they're down.
- Only layers whose every credit offers OGA-BY, CC-BY or CC0 ship, so nothing is share-alike. The generator itself is never committed (`tools/cut-scions.py` cuts from a checkout), and the Credits screen lists every author from the cut's own credit list.

## 2026-11-02 (implementation, Milestone 8ab): the emblem wears the House's colors

- Josh: "When making a house the colors should be shared between the house and emblem."
  - A House's emblem is always painted in its two House colors: the field in the first, the second color for the division or the charge. The Emblem step no longer has its own tincture pickers.
  - Designing, rerolling or rolling a whole House keeps the two in step. The metals stay in the heraldry content for older saves, but new emblems don't use them.
- Bots in the muster now fill a Job their House doesn't field yet (Knight, Soothsayer, Magus, Soldier first) when their best-suited Job is already taken. Before this they drafted mostly Soldiers, with no Pugilists, Minstrels or Gamblers.

## 2026-11-02 (implementation, Milestone 8aa): the muster, an opening recruit draft

- Josh: "Should be an initial draft recruit phase during house creation, where you get to select a few scions to promote." He chose a **shared draft, taking turns** (decision card).
  - Once every House has sworn, the city's volunteers gather: Houses × (starting Scions + `founding.musterExtra`, 1) of them, rolled with no House's blood (they are the city's, not a line's).
  - The Houses pick in a random order, then snake order (the loot draft's `snake`), until each has its starting Scions.
  - Each pick becomes a Scion at once, in the base Job its House chooses, with the starting JP and gear the old random Scions had, and full Sanity and MP by its own caps.
  - The last pick opens Year 1. The oath can't be taken back once the draft starts.
  - Each House's own-blood starting recruits are still rolled as before; only the starting Scions come from the muster.
- Josh (Q94): the muster is a public showing. Every House sees everything about every volunteer (stats, potential, every trait, growths, Tarot): `founding.musterInsight` is 3, the Insight that reads all of it (§6.4).
- Bots pick the volunteer with the best stats (growth as a tie-break) and the Job those stats suit.
- Fixed on the way: a Scion promoted with a Sanity- or MP-lowering trait (Brittle Mind) started above its own cap.

## 2026-11-02 (implementation, Milestone 8z): a drawn Town Map

- Josh: "Some more visual flair… draw some of the shapes of the houses", and "the scion tokens are hard to distinguish".
  - Each of the 8 Seats has a 16×16 pixel silhouette, drawn in the House's color in its keep.
  - Each of the 16 House buildings has a 12×12 icon in place of the old text glyphs.
  - Each Scion's chit shows what their Job carries (14 icons; recruits a hood), ringed in their House's color, with their initials beneath. All drawn for this game (`icons.ts`, `PixelArt.tsx`).
- The chits will switch to each Scion's sprite head once the LPC Scion sprites are in (§15.1 portraits).

## 2026-11-02 (implementation, Milestone 8y): heraldic charges

- Josh: "The single letter emblem is kinda weak… draw your own". Every one of the 44 charges in `heraldry.json` is now a 16×16 pixel silhouette drawn for this game (`charges.ts`; §15.1 pixel art throughout). Each is outlined in black so it reads on any field, with dark details (eyes, doors) and light ones (flames, pages).
- Reading: on a plain field the charge takes the House's second tincture, unless the two are too alike to tell apart. On a divided field it is bone, or sable on a pale field, so it reads across both halves. A second charge now shows, small, in the chief.

## 2026-11-02 (implementation, Milestone 8x): the prologue, and people cards that read

- **Prologue** (Josh: a splash explaining the kingdom swallowed by a rift, the monarch gone, the Great Houses left to rule together despite their own interests). It opens the standalone game: five lines rise one by one under a torn sky, and you can click to show all, Skip, or Enter the city.
  - Readings: the kingdom still has no name (GLOSSARY ❓), so the text says "the capital" and "the city". The monarch is "the King", in keeping with §14.7's proposed fiction and the Year 10 Cursed King. No new names.
- **People cards**:
  - Stats are a row of small plaques, with Sanity in magenta and MP in blue.
  - Potential and Loyalty sit on one line.
  - The Tarot card and every trait get a line of their own: the name, then what it does in Crunch mode, or its flavor line in Flavor mode.
- **Names**: a Scion's (or a Retired one's) name is written in their House's color and followed by the House name as surname: "Beatrix Ashgrave", and a Ward carries their own House's name. A recruit has not earned the name and shows only their own.
  - Reading: the House name is the surname; the spec is silent on surnames. Where the primary color is too dark to read on the dark ground, the secondary is used.

## 2026-11-02 (implementation, Milestone 8w): a dark fantasy skin

- Josh found the interface "very standard AI game". Following §15.1 (a dark base; a pixel display face for headings and numbers, a readable humanist face for body text):
  - Headings, the title, the Year and battle titles are in **Jacquard 12**, a pixel blackletter. Body text is **Alegreya Sans**. Both come from Google Fonts (SIL Open Font License), with system fallbacks.
  - Colors are soot, old bronze, parchment and dried blood. Panels are dark wood-and-iron with a faint inner rule and gilt corner brackets. The main button is a blood-red seal with a gilt edge; the quiet ones are iron. Tracks and the timeline are inset, and the current Year glows.
  - The Town Map keeps its sky that darkens toward the rift.
- Josh chose (decision card, 2026-11-02) that the opening recruit draft is a **shared draft, taking turns**: all Houses pick from one pool in snake order. It is built in its own step.

## 2026-11-02 (implementation, Milestone 8v): amounts as sliders and steppers

- From Josh's play: every number box (Commons pledges, Crisis pledges, bids and reserves, deals) is now one control: − and + buttons, a slider when there is a ceiling (what you hold, what is needed), and the number itself, which can be typed into but reads as a counter. Typing replaces the number (the stuck leading "0" is gone) and is clamped to the range. Gold amounts in bids, reserves and deals step by 5.

## 2026-11-02 (implementation, Milestone 8u): a clearer founding

- From Josh's first play on the founding screen. The traits list never holds more of a kind than the set allows: a full kind with room for two greys out the rest, a kind with room for one swaps (radio buttons), a Bloodline makes room for itself by giving up the second Major Trait and the Major Flaw, and a Major Flaw gives the Bloodline up. Each kind shows "n of m", the step says what is still missing, and a whole set is kept at once (no separate Keep button).
- The two "Swear, keeping…" buttons became one "Swear the Pact" step: what an Ambition is, the two dealt as choices (each category with what earns it, from §3.4), then one button. Before the oath, "Your people" says the first Scions join once every House has sworn.

## 2026-11-02 (implementation, Milestone 7bc): the Hindu, Persian and Chinese Idols

- Per Josh's answer to Q93, the last three Idols are demons and usurpers from those myths, given titles rather than names, like the first three: **the Ten-Headed King** (the rakshasa king, D172), **the Serpent-Shouldered King** (the usurper with serpents at his shoulders, D178) and **the Bull Demon King** (the demon king of the western road, D227). Each is an offer first (kneel for a blessing at a price, defy it, or try to cheat it), a level-6+ two-phase boss if refused or cheated, and drops a Lore Relic: the Moonlight Blade, the Usurper's Crown, the Iron Cudgel.
- Reading: Idols are met at the end of Pilgrimage cards, and only the Barrows and the Shrine of Six offer Pilgrimages (§14.1). The Serpent-Shouldered King waits in the Barrows; the other two keep shrines at the Shrine of Six. Each region now holds three Idols.

## 2026-11-02 (implementation, Milestone 8q): commanding a battle on screen

- A battle fought by hand opens on the battle screen as it happens, for every House. The turns so far play out, and when a Scion's turn waits on this seat, a command bar lists what they can do from where they stand. It offers abilities with their MP and TP, satchel items, Move, Defend, and handing this turn or the rest of the battle to the gambits. A choice that cannot be used is greyed out, and hovering it says why.
- A choice aimed at the Scion goes at once. One aimed at someone or at an area lights the cells it may go to: click one, or move through them with the arrows and press Enter. Escape backs out. Moving first keeps the turn, as the rules allow.
- Readings:
  - The screen can be hidden ("Hide the battle"), and the expedition panel then offers "Open the battle"; its own two gambit buttons stay there too.
  - A battle seen live does not open again as a replay when it ends; it is in the list of battles to watch again.

## 2026-11-02 (implementation, Milestone 8t): battle sound effects

- 46 battle cues ship, 126 takes in all (2.4 MB), cut from the BOOM "Designed" libraries. `content/audio/sfx.json` names each cue's source file (validated by `schemas/audio.schema.json`); `tools/cut-sfx.py` finds the variations inside each file, keeps up to three, trims and fades them, and writes mono Vorbis at 44.1 kHz and −16 LUFS into `public/sfx/sovereign-pact/`. The packs stay out of the repo. Each turn of a battle plays its cues as it comes on screen, a random take each, pitch ±5%. A Sound effects checkbox and volume sit under Music.
- Readings:
  - A Scion's blow sounds like their weapon (sword, axe, mace, spear, bow…: swing, then landing). A creature's sounds like its first telling tag: beasts, dragons, insects and the like bite (a 2×2 or larger one mauls); constructs, the armored and giants strike heavy; undead, spirits, demons and the Unknown claw.
  - Spells cast and land by element (the six, plus an arcane pair for the unelemental); heals, buffs, debuffs, summons, vanishing, telegraphed charges and boss phases each have their own.
  - Falls thud; an injury cracks a bone, and a Devastating one (or a death) gets the Death Whistle's scream; lost Sanity a distant one.
  - The Creature Foley library on Josh's PC holds bites, scratches, steps, wings and body falls, not voices, so §16.1's growls and moans per tag wait for a voice library. Stepping back through a replay is silent. Ambience (§16.3), UI sounds and the mixer's ducking come later.

## 2026-11-02 (implementation, Milestone 8s): monsters on the battle screen

- Every enemy, boss, summon and hazard (339 ids) has a picture cut from the two 1000-Monster Mega Packs. `content/sprites/manifest.json` names each id's source file (validated by `schemas/sprites.schema.json`); `tools/cut-monsters.py` crops each to its drawn pixels and writes lossless webp into `public/sprites/sovereign-pact/enemies/`, about 6 MB in all. The packs themselves stay out of the repo, as their license asks.
- Readings:
  - 286 ids match a pack file by name, the rest by the pack codes the spec cites, and about 46 were picked by eye. Some ids share a picture where the packs have one fitting monster (corpse hound and bone hound, the hanged shadow and the Hanged Man, the undine and Temperance, the arcane cannon and the turret, the machine golem and the Chariot; the unknown beast is the Siege Beast, as §14 says).
  - The pictures are larger than a grid cell, so each fits its cell's width and stands up out of it, scaled smoothly rather than by whole pixels. A unit with no picture keeps its initials token; Scions keep theirs until the LPC sprites come.
  - Every picture faces the way the pack drew it (`flip: false`); flipping one is a one-word change in the manifest.
  - Weak matches to swap when Josh has seen them: the Court crossbowman and soldier look like science fiction, the goblin shaman is an old human, the weasel ninja is tiny.

## 2026-11-02 (implementation, Milestone 8r): music

- The 18 tracks ship as Opus in Ogg at 48 kb/s, loudness-matched to −16 LUFS, cut to 3 minutes at most with a 4-second fade, about 1 MB each (`tools/encode-music.sh` from Josh's folder; the sources stay out of the repo). Each screen plays its track from §16.2, looping, crossfading over 1.5 s. A Music checkbox and volume slider sit over the Accessibility panel, kept in the browser; a Credits panel lists every asset author.
- Readings:
  - Until a House picks its Settlement theme at creation (§16.2), the seat picks it: House 1 the Celtic one, House 2 Night Market, and so on.
  - Pools §16.2 does not name: Hollow Wood, Shrine of Six and Dragon Reaches play Anime Battle Music; Forge Ruins and Deep Cold, Crimson Horizon; Drowned Marches and the Faceless City, Dark Epic.
  - An Arcana is fought to Samurai Spirit: Cursed Oni, like a Hunt's quarry; the expedition's result and the loot draft play The Lost City of Atlantis.
  - Browsers start sound only after a click or key press, so the music begins with the first one.

## 2026-11-02 (implementation, Milestone 8p): the battle as the screen sees it

- The view's `expedition.fight` now carries the replay so far (with any summons since the start), everyone's vitals now, and, for the House whose Scion's turn it is, the turn's choices: the cells the Scion can move to, every ability (Attack first) and every satchel item, each with its MP and TP cost, why it cannot be used now if it cannot, and how it is aimed.
- Aiming comes in three kinds: at the Scion themself (self, whole-side and random shapes, summons, Forms, songs), at one of the listed targets (single and lobbed), or at any cell of a side (areas). A move alone keeps the turn and the choices are worked out again from the new cell.
- Readings: the other Houses see the battle and whose turn it is, never the commander's choices (they are not hidden, only not theirs to make). Gambler's Double Down and the Tinkerer's Components keep their bots' picks when a command leaves them out; Pugilist combos of more than one move wait for the command bar.

## 2026-11-02 (implementation, Milestone 8o): battles by hand

- Expedition battles now wait on the Houses (§10.4, §15.8 "the battle is playable"): the clock runs through the enemies' turns by itself, and stops on each Scion's turn until the House the Scion fights for (a Ward's host) commands them: a move, then an action (an ability on a cell, an item, Wait or Defend). The battle rules check the command as they check a gambit's; one they refuse changes nothing.
- A House can hand one turn, or the rest of the battle, to the Scion's gambits. A bot does that every turn, and so does a player who times out, so the gambit engine is the bot in real combat as §6.11 says. A table option, **Battles: Command / Gambits**, lets the gambits fight every battle without stopping; the simulator and the tests use it. Command is the default.
- Readings:
  - Fear, the Turned, Berserk, Confusion, Madness and a feral Form take the choice away (§10.8): those Scions act by themselves even in a commanded battle. Summons always follow their gambits.
  - A battle an event starts carries the rest of the event's outcome with it: what comes after the battle in the outcome follows a victory (as it always did), and nothing else moves until the battle ends. A trapped Cache opens after its ambush is beaten. A loss the Bastion of the Gate turns into a fallback now also hands the command on if the Leader fell.
  - No each-Scion or secret option starts a battle (a content check): their outcomes land one after another, and a battle in the middle would hold the rest.
  - While a battle is under way, the expedition's other moves wait for it. The battle lives on the state turn by turn; its events move into its replay as each turn is played, so a long battle stays small (under 40 KB in the tests), and it never goes into a save (saves are taken at the start of a Settlement Phase).
- This step gives the screen a plain battle panel (whose turn it is, and the two gambit buttons); the command bar on the battle screen comes next.

## 2026-11-02 (implementation, Milestone 8n): accessibility toggles

- An Accessibility section under the timeline holds the five toggles of §15.8:
  - **Reduce flashing:** no pulsing Last Stand (a dashed outline instead), no injury flash, no shimmering Gate.
  - **Reduce motion:** no transitions, no tilted planes, damage numbers shown without flying, as the system's own reduced-motion setting already does.
  - **Color-blind palette:** heals, crits and Sanity damage change color (blue, amber, violet) and also carry a mark (+, ✦, ◉), so color is never the only cue.
  - **Larger damage numbers.**
  - **Full battle log:** the log under the battle shows every turn so far, numbered, to read instead of watch.
- Reading: these are per-viewer conveniences, kept in the browser (localStorage) and never in the game's state, so they do not travel with a save. Element icons on the battle grid come with the sprite pipeline; until then elements show only in words.

## 2026-11-02 (implementation, Milestone 8m): founding a House step by step

- Founding now shows a House designer (§5.1), with the House's emblem, name and motto at the top and five steps:
  - **Name:** House name and motto.
  - **Colors:** two swatches from the palette.
  - **Emblem:** shield, division, charge, an optional second charge, and two field tinctures.
  - **Seat:** one of the Seats, and an element or none.
  - **Traits:** every House trait by kind, picked freely. "Keep these traits" is enabled only for a shape §5.7 allows, and asks for the element that hates the House when Elemental Bane is taken.
- Each step has its dice (reroll that step), and Random House rerolls everything. Every change is one `design` move that the rules check as a whole House, so the House on screen is always valid.
- The view gives the House its own `bane` so the traits step can show it.
- The Settlement music theme stays on its rolled value until the music is in (it has no screen yet).

## 2026-11-02 (implementation, Milestone 8l): Wards in deals

- The offer form now lists the House's own Scions to give as Wards, and the chosen House's Scions to ask for as Wards (§6.9), closing the gap noted under 8g.
- Reading: the form lists every Scion, because whether a Ward may be passed on depends on its Loyalty (Sworn), which no House sees. The rules refuse a Ward that cannot go, with the reason, when the offer is made (giving) or accepted (asking).

## 2026-11-02 (implementation, Milestone 8k): the satchel on the road

- The expedition panel lets a House with a Scion marching open the party's satchel between nodes (§13.7): a Use button for each kind it may open now (Pilgrim's Bread at a Camp, a Lantern, a Signal Flare on a Rescue card), and a Scion to name for those that go to one (Widow's Tea, a Smuggler's Flask).
- The view gives the viewer `opens`: each kind it may open now and, when one needs a Scion, the Scions it may go to, worked out by `cannotOpen`.

## 2026-11-02 (implementation, Milestone 8j): your people

- "Your people" is now a panel of cards (§6), grouped as Scions, Retired, recruits and the Lost. Each card shows what the House knows: age, level and Job, stats, Sanity and MP, potential, Tarot, traits, injuries (with Years left), a Ward's birth House and, with Insight 3, its Loyalty.
- In the Settlement Phase, unsealed, the cards carry the moves that change who people are:
  - a recruit: Promote into a chosen base Job, at its price, while a ceremony is left this Year;
  - a Scion: Retire; a Retired: Return to arms;
  - Mend an injury with a cure item from the stash, one button per injury it mends;
  - Draw a new Tarot (a Tarot Token) or Drink a Passive Draught, when the House holds one and the Scion may.
- The view gives the House `mine.promotion` (price, ceremonies left), `mine.cures` (which stashed cure mends whom, and what), and `mine.tarot` / `mine.draught` (who may use each). The rules work these out.
- Other Houses' Scions stay in the table below, as before.

## 2026-11-02 (implementation, Milestone 8i): building

- The Settlement Phase shows a Building panel (§8.2–8.5):
  - **Your House:** every building with its current level, what the next level does, and a Build button at its price (with the reason when it cannot, such as the masons being busy or the House being short). This Year's work shows as rising, with Cancel for a full refund.
  - **The Commons:** every project open now, what it does, what its next level still needs, a pledge form (public and final, Renown by share), and the House's one proposal a Year to spend the Commons' stock on it.
- The view gives the House `mine.builds` (the next level, its price after the House's discounts, and why it cannot build) and `mine.projects` (what each open project still needs, and why the House cannot propose it). The rules work these out; the screen only shows them.
- Every disabled button now looks disabled across the client.

## 2026-11-02 (implementation, Milestone 8h): readying Scions

- The Settlement Phase shows a readying panel (§12.1, §13.1), one Scion at a time (tabs):
  - **Job:** the current Job, the JP left in each Job, and the Jobs the Scion may take now (advanced ones once their prerequisites' JP is earned).
  - **Abilities:** the primary Job's actives and passives with their JP prices; Learn is enabled when the JP covers it.
  - **Secondary set:** any other Job with an active bought, or none.
  - **Passives:** every bought passive as a toggle, with the points used out of the budget.
  - **Gear:** each of the eight slots with what is worn, Take off (not for a cursed piece), and the stashed items that fit that slot.
- The view gives each of the host House's own Scions and Retired a `kit`: JP left by Job, the abilities known, the passives on, the budget and points, the Jobs it may take, and which stashed items fit which slot. The rules work these out, so the screen never guesses.
- Reading: a Scion's JP, abilities and passives are the host House's to see, like Growth; rivals see Job, level and gear as before. A Ward's kit goes to the House hosting it, which outfits it (§13.4).

## 2026-11-02 (implementation, Milestone 8g): deals between Houses

- The Settlement Phase shows the Deals panel (§8.9). It lists every deal the viewer may see:
  - offers to it, with Accept or Decline;
  - its own offers, with Withdraw;
  - public deals between others, shown for information.

  Each deal reads as what moves each way, and whether it is public or private.
- An unsealed House can make an offer:
  - to another House;
  - giving Gold, any materials it holds (capped at what it holds) and items from its stash;
  - asking for Gold and any material;
  - public (logged, counts for Renown) or private.
- Readings:
  - Wards are not yet offered from this form; the rules take them, and the form adds them with the Ward screens.
  - An item another House offers from its own stash shows as "an item": its stash is hidden from the viewer (the view shows only one's own stash and what people wear).

## 2026-11-02 (implementation, Milestone 8f): the market

- The Settlement Phase shows the market (§8.6, §13.4a, §13.7). It has four parts:
  - **In the shops:** the goods sold first come, at the House's own price.
  - **Sealed bids:** each lot with its reserve. The House places or changes its bid, and sees no one else's.
  - **Consumables:** what the House can buy now, from a Commons shop or its own building, at its price and with its count held.
  - **Your stash:** items not worn, which the House can put up for sealed bids with a reserve. This needs another House to bid.
- The view now carries the two prices the screen cannot work out alone:
  - each shop lot's price to the viewer (`cost`, after Patrons of the Guilds' discount);
  - the House's own consumable list with its prices (`mine.shop`).

  Both are public information about the viewer's own House.
- Reading: an item shows its tier, base, item level, curse, and its properties' names, with their texts on hover. A fuller item card belongs with the readying screens.

## 2026-11-02 (implementation, Milestone 8e): the Settlement Phase's decisions

- A Decisions panel gathers what the Settlement Phase asks of a House (§15.2, §15.7):
  - **The open vote:** its question, its options, and each House's hand as its emblem, cast in the open. A House votes from it.
  - **Town events:** each one the House decides, with its options. A House event is marked as seen only by its House. Once a House has chosen, it sees its choice and which Houses are still deciding.
  - **The Crisis:** its Need (public), the House's own pledge so far (private), a pledge form for each thing it needs (Gold, materials) capped at what the House holds, and the temptation, where there is one.
  - **Dark Bargains:** each whispered offer, with Accept (naming the rival House a bane falls on) or Refuse.
- Readings:
  - The panel also shows in the Expedition Phase, for a Bargain that comes then (the Gate's Reflection, Year 20). Votes, events and the Crisis belong to the Settlement Phase, so only Bargains appear there.
  - Pledging and the temptation wait for an unsealed Year, as the rules do. Voting and choosing do not, as the rules allow them sealed.

## 2026-11-02 (implementation, Milestone 8d): the Rift Gate's cards and the expedition's chain

- The Settlement Phase shows the Rift Gate's offer as cards (§9.1). Each card shows:
  - its type, with a line on what it is for;
  - its pool and level;
  - its party size, and the Lost it would bring home if it is a Rescue;
  - what waits at the end, where the card names it: a mandatory boss, a Hunt's quarry, a Pilgrimage's Idol, or an Arcana.
- Each House's vote shows on the card it backs, as the House's emblem (votes are public, §15.7). An unsealed House votes or changes its vote from the card.
- The Expedition Phase shows the chain (§9.3):
  - The places passed show what they were. The next one is outlined. The rest stay face down, and the boss waits at the end.
  - A 2×4 card shows each party's road.
  - Below the chain: the party, with the Leader crowned and the out-of-the-fight dimmed; the satchel; and the haul so far.
- Readings:
  - A card drawn from a pool shows no boss. Its boss is known to the rules from departure, but §9.1 shows a boss type only with a Rift Observatory, and that preview is not built yet. Only the bosses the card itself names are shown.
  - The node names and glyphs are placeholders until the Oryx icons are cut.

## 2026-11-02 (implementation, Milestone 8c): the battle screen, playing back

- A battle now opens on its own screen as soon as it is fought (§15.5). The pieces:
  - The enemy grid (E3 E2 E1) faces the party's (Front, Middle, Back) across a gap, both planes tilted.
  - The enemy panel is on the left, with HP. The party panel is on the right, with HP, MP, TP, Sanity, the four Durability pips (cracked under half, dark when Broken) and statuses.
  - The acting combatant glows. A telegraphed charge hatches its target cell red.
  - Damage numbers pop from the struck combatant: white, gold and larger for a crit, green for a heal, magenta for Sanity, with "Legs!" and the like on Scions and "Weak!" on a weak point.
  - An injury roll gets its own moment: the d20, the total, and the result in its band's color. The turn lasts twice as long.
  - The turn's headline sits above the field and its log lines below.
- Controls: play and pause, step a turn either way, 1×/2×/4×, skip to the end, and a turn slider. By keyboard: Space, the arrows, End and Escape.
- Several battles in one move queue up ("Next battle (2 more)"). A Battles panel lists the last twelve to watch again. "Watch battles as they happen" can be turned off, and the choice is remembered on that device.
- Readings:
  - The tokens are CSS (initials in House-colored rings) until the sprite pipeline exists (HANDOFF §8). The 4× gambit speed of §15.5 is one of the speed buttons rather than forced for Sorties.
  - Reduced motion (the system setting, until the game's own toggles exist): no tilt, no slides, no pops floating away (the numbers simply show for the turn).
  - Under 900 px the panels go under the field, and the controls stay pinned to the bottom.

## 2026-11-02 (implementation, Milestone 8b): battle replays

- Battles are still fought by gambits (DECISIONS, Milestone 6), so the battle screen (§15.5) plays them back. The rules record each battle as it is fought (`combat/replay.ts`):
  - who fought (names, sides, sizes, maxima),
  - every turn's events,
  - and after each turn, the vitals that changed: HP, MP, TP, Sanity, place, Down/Dead/Last Stand/Charging/Fled, Durability and statuses.
  The screen draws what was recorded and never re-runs the rules. Recording changes nothing: a recorded battle plays out exactly as an unrecorded one (tested).
- Expedition battles and Sorties are both recorded. Every House sees every battle, Sorties too, since the log already tells them all.
- Readings:
  - A replay is large (a long battle is up to about 100 KB). So the state keeps a move's replays only until the next move, and the screen keeps its own copy of what it has seen. A save never holds one (`checkpoint` drops them), so the 64 KB budget is untouched. On Vibe Pulse this means a replay crosses the network once, with the move that fought it.
  - A hidden trap's place is not in a replay: the field's hazards are not recorded, only the events, and a hidden trap makes none until it is sprung or disarmed.

## 2026-11-02 (implementation, Milestone 8a): the Town Map, first prototype

- The Settlement Phase now shows the Town Map (§15.6). Its pieces:
  - The Rift Gate tears open at the top edge.
  - The Commons sits in the middle, with its treasury, the year's Crisis, and its projects at their levels (those being paid for show as "rising").
  - Each House's Seat stands around it, with its keep and its buildings at their levels, in House colors with the emblem and a banner.
  - The walls run along the bottom.
  - The sky moves from dusk in Year 1 to red in the last Year, and Doom draws cracks of light along the horizon.
- The viewer's people stand as chits by their Year assignment. Dragging a chit onto a place assigns them; so does picking a chit and then the place, which also works by keyboard and touch. The places and what they do:

  | Place | Assignment |
  |---|---|
  | Keep | Rest |
  | Chapel | Chapel |
  | Infirmary | Infirmary |
  | Scriptorium | Study |
  | Training Ground | Train, or Teach for the Retired |
  | Farm, Lumber Camp, Quarry, Mine | Work there |
  | The walls | Guard |
  | The Rift Gate | Sortie |

  The rules refuse what is not allowed, and the reason shows.
- Readings:
  - The tiles are drawn in CSS for now. The Oryx tiles replace them once the packs are cut (HANDOFF §8.5), and the layout stays: four Seat quadrants around the Commons, rather than a 60×40 panning tile map, until the tiles exist.
  - Only the viewer's own chits are shown. Other Houses' assignments are private, as they are in the view.
  - A chit dropped on the Gate goes on the House's Sortie for this Year, or the first Sortie on offer if the House has none yet. A Sortie picker comes with the Gate's own panel.

## 2026-11-02 (implementation, Milestone 7bb): the last four consumables

With these, every consumable in §13.7 works.

- **Thief's Candle** (battle data `reveal`). It disarms every hidden trap on the party's grid, and every enemy Lurker's Readiness drops to 0.
- **Bottled Chorus.** It plays a March, Speed +1 to every ally, for 200 ticks (status `bottled_chorus`).
- **Component Pouch** (`grantParts` 2). A Tinkerer target gains the 2 Components its recipes want most, picked the way the bots pick from an offer. On anyone else it does nothing.
- **Passive Draught.** A new Settlement Phase move, `drink_draught {person}`. One of the House's Scions gains the blessing Draught-Strong: passive budget +1 until the Reckoning, so for the Year's expedition.
  - At every Reckoning, a Scion whose budget shrank now sheds passives, the last equipped first. Before this, a faded blessing could leave a Scion over budget.
- Bots:
  - The Candle on a first turn against a Lurker with a head start, or a hidden trap.
  - The Chorus once three foes stand.
  - The Pouch for a Tinkerer missing a recipe's parts.
  - Bots don't buy Tarot Tokens or Passive Draughts yet.
- Readings:
  - Thief's Candle, "reveals every hazard on the enemy grid". Hazards on the enemy grid are always in plain sight; the hidden ones are traps on the party's grid. So the Candle finds those, and a trap that is found is stepped around (disarmed). "A Lurker loses its free turn": in battle, its head start (CT) is gone.
  - Bottled Chorus, "a Minstrel song for 2 turns": the bottle holds a March. Two turns is 200 ticks.
  - The Component Pouch picks the Components itself, as the bots do. A choice by hand comes with the battle screen.
  - Passive Draught: "for one expedition" means until the next Reckoning. It is drunk in town, where passives are equipped.

## 2026-11-02 (implementation, Milestone 7ba): carried items, and the Tarot Token

- The **Saint's Tooth** and the **Dice of the Marches** work from the party satchel on a Scion's injury rolls, in battle and in expedition events (`carriedRoll` in `combat/injury.ts`). Each is spent when it works.
- The **Tarot Token** is a new Settlement Phase move, `draw_tarot {person}`. One of the House's Scions draws a new Tarot, never the one they had, once in their life (a new history counter, `tarot_tokens`). The log names the Scion but not the card; only their House sees it.
- Bots pack one Saint's Tooth and one Dice of the Marches when they hold them.
- Readings:
  - Saint's Tooth. "A Mortal wound becomes Devastating (severed)": the only Mortal wound is on the Body table, which has no severing. The wound becomes the Arms table's Severed instead (`tuning.consumables.uses.toothResult`): the saint takes an arm in place of a life. A cap on injuries never softens it.
  - Dice of the Marches. "Reroll one injury roll, before seeing the table; whoever holds it decides." The rule decides for the holder: it rerolls a d20 of 5 or less (`diceRerollAt`), seen before the table is read, and keeps the second roll.
- Left for 7bb: the Passive Draught, the Thief's Candle, the Bottled Chorus and the Component Pouch.

## 2026-11-02 (implementation, Milestone 7az): the satchel between nodes

- A new move, `use_item {id, person?}`, opens the party satchel between nodes.
  - **Camp items** work only when the last node was a Camp:
    - Pilgrim's Bread restores the whole party.
    - Widow's Tea gives a Scion Sanity +20%, and Sleep for the next battle's first 100 ticks.
    - The Smuggler's Flask makes every location whole for the next battle, for Sanity −5%.
  - **The Lantern** lights the next node. If that node is an Encounter (or an event's, a raid or a lair), the party gets the Surprise, even against a quarry that would ambush.
  - **The Signal Flare** works on a Rescue card: one of its Lost Scions joins the party at once.
- Readings:
  - The satchel belongs to the party. Out of battle, as in battle, any House with a Scion marching may use anything in it, whoever packed it.
  - HP is whole at the start of every battle, so Pilgrim's Bread's "the whole party to full HP" would do nothing. It restores what the road wears down and a Camp does not: the whole party's MP, to full.
  - "Joins the party at the next node" is read as joining now, between nodes, so the Scion fights at the next one.
  - Bots:
    - They pack one each of the road items they know how to use: Pilgrim's Bread, Widow's Tea, the Smuggler's Flask, the Lantern, and the Signal Flare (only on a Rescue card).
    - At a Camp they use these for a Scion under half their MP, Sanity or a location's Durability.
    - They light a Lantern before an Encounter, raid or lair, and fire the Flare whenever it can bring someone back.
    - They now keep one Lantern at home.

## 2026-11-02 (implementation, Milestone 7ay): the hand-coded battle items, as data

- Most of §13.7's "special" battle items are now plain battle data, using four small additions to abilities: a status may name a `tag` (only targets with it take the status), `ownHouse` (only the user's House's Scions take the effects), `bossReadiness`, and `cast` (a Job active cast at once).
  - Ember Oil, Brine and Stormwax give the Scion's weapon a fire, water or wind edge (status `edged`) for the battle. A new edge replaces the old one.
  - Oathwine gives every Scion of the user's House on the field +10% damage (`oathbound`) for the battle.
  - Blackroot Chew mends 5% of every location's Durability at the start of each turn for 300 ticks (`durPctPerTurn`).
  - Hollow Ivory Dust Stuns the undead and constructs in a cross.
  - Wine no longer makes a Scion of the Fond of Wine Tipsy (the trait gains `immune.tipsy`).
- Readings:
  - Grave Dust: 18 of the 24 undead enemies are immune to Fear, so the dust inflicts its own status, Turned. A Turned enemy flees as the Afraid do, fearless or not. A boss it hits loses 30 Readiness on top.
  - The Mourning Veil's cost, "Sanity −10% after", is paid when the veil is worn. It then makes the Scion take no Sanity damage and immune to Fear for the battle (`veiled`). Paying up front keeps the cost in the battle that bought the protection.
  - Blackroot's "Sanity −5" is read as 5% of maximum Sanity, like every other Sanity cost on a consumable.
  - The one generic Scroll ("names its spell when found") is now five Scrolls, each naming its spell: Firestorm, Glacier, Tempest, Mending Rain and Breath of Life. A Scroll casts its spell at once, for no MP, from the reader's own stats.
  - Bots use Grave Dust and Hollow Ivory Dust once two of their targets stand, and Oathwine once three foes stand and no Scion of their House has drunk it yet.
- Still hand-coded, for 7az: Thief's Candle, the Bottled Chorus and the Component Pouch in battle, and the camp, node, held and town items.

## 2026-11-02 (implementation, Milestone 7ax): consumables in battle

- Any Scion may use a consumable from the party satchel as its action (`{do: "item"}`), for 100 CT, or 60 under the Vagabond's Quick Hands (`itemCt`). Each consumable acts as the ability its content describes: Tonics heal, salves mend Durability, Antidotes and Clarity Draughts cure, Smelling Salts revive, Ethers restore MP (a new `mpPct`), bombs strike a 3×3, and Nets root. What a battle uses leaves the expedition's satchel, the first packed of its kind first.
- Herb Lore (`itemHealPct` 30) and the Herbalists (20) raise what consumables heal and mend; Herb Lore is no longer marked for later.
- Readings:
  - A bot Scion without a gambit list of its own reaches into the satchel in this order: Smelling Salts on a Down Scion, a Tonic on an ally under 35% HP, a Clarity Draught or an Antidote on the afflicted, a salve on a location under 30%, an Ether when its own MP is under 20%, and a bomb when three foes stand (`tuning.consumables.bots`).
  - A Scion with its own gambits uses items only through rules that name them (`do: "item:tonic"`).
  - Thrown single-target items (the Net, Caltrops, the Hangman's Rope) reach any column.
  - The hand-coded specials (Grave Dust, edges, Oathwine and the rest) wait for the next PR, and so does Wine's exception for the Fond of Wine.
- Six 2-House campaigns from seed 1 (`npm run sim:campaign`): mandatory expeditions won rose from 6 to 8 of 18, and wipes fell from 31 to 30.

## 2026-11-02 (implementation, Milestone 7aw): packing the party satchel

- A House packs the satchel as it fields its Scions (`field` takes an optional `pack`, by id and count), from what it holds at home. The satchel holds one consumable a slot, 12 slots (`tuning.consumables.satchel`), and remembers who packed each one.
- Unused consumables go home to the Houses that packed them when the expedition closes. A wiped party loses its satchel with everything else it carried (§9.9). Every House sees the satchel.
- Readings:
  - Each House may fill its share of the 12 slots: 12 × the Scions it fields ÷ the card's seats, rounded up, and never more than the satchel has left. First come, so no House can fill it alone.
  - A bot packs the battle consumables it holds, Tonics first, up to its share.
- Using them in battle comes next.

## 2026-11-02 (implementation, Milestone 7av): consumables as data, and buying them

- `content/consumables.json` holds §13.7's list, the slashed entries split into their own items (Tonic, Strong Tonic and Vital Draught; Firebomb, Frost Flask and Shock Jar; Ember Oil, Brine and Stormwax…), 41 in all. Each has a first-pass Gold price, where it is sold, when it is used (battle, camp, node, town or held), and either a battle effect shaped as an ability or a hand-coded `special`. Its schema is `schemas/consumables.schema.json`.
- A House holds consumables by count (`House.consumables`), seen only by that House. It buys them in the Settlement Phase (`buy_consumable`, 1–10 at a time) wherever they are sold.
- Readings:
  - "Apothecary 1/2/3" is the Apothecary's stock tier, which expedition finds raise like the other shops'. "Workshop", "Chapel", "Farm", "Shrine", "Forge" and "Scriptorium L2" are the buying House's own building at that level. "Market" is the Great Market and "Curio" the Curio Dealer.
  - A House pays the list price at its own buildings. The Patrons of the Guilds' discount applies only in the Commons shops.
  - Caltrops slow, and the Net and the Hangman's Rope root, the one enemy they are thrown at. The enemy grid has no cell traps to place them in.
  - Wine's Accuracy malus is a new status, Tipsy.
  - A bot keeps a few Tonics, Bone Salves, Antidotes, Clarity Draughts and Smelling Salts at home while it has 40 Gold to spare (`tuning.consumables`).
- Packing the satchel, using items in battle, and the camp, node and carried items follow in the next PRs.

## 2026-11-02 (implementation, Milestone 7au): every event pool meets its budget

- Twenty-eight events (556 in all) bring every region to 25: two each for the Beast Lands, the Hollow Wood, the Drowned Marches and the Barrows, and one or two for each of the rest. With the general pool at 150 and the five card-type pools at 25, every pool HANDOFF §6 budgets is now full; `npm run events` shows each as ok.
- Maiming is 0.12% of outcome weight, well under the 2% budget, and every subject rule is used at least five times.
- Reading: the Name Wall's subject is a random Scion ("one of the uncrossed names is a Scion's"); crossing it out either lets the party pass as the city's own or silences that Scion.

## 2026-11-02 (implementation, Milestone 7at): sixteen region events toward 23 each

- Sixteen events (528 in all): two each for the Deep Cold, the Pit, the Forge Ruins, the Faceless City, the Apostate Court, the Shrine of Six, the Dragon Reaches and the Outer Dark. Those eight regions now have 23, the other four 22; the budget is 25.
- Reading: the Healing Hands names its subject with `scion:injured:any`, falling back to the Scion with the least Sanity when no one is injured, so the shrine always has someone to mend.

## 2026-11-02 (implementation, Milestone 7as): sixteen region events toward 22 each

- Sixteen events (512 in all): two each for the Beast Lands, the Hollow Wood, the Drowned Marches and the Barrows, one for each of the other eight regions. Four regions now have 22, the rest 21; the budget is 25.
- Reading: the Dryad's Bargain is an each_scion event on both options; each Scion decides whether to give her a lock of hair.

## 2026-11-02 (implementation, Milestone 7ar): every region reaches 20 events

- Sixteen events (496 in all): two each for the Drowned Marches, the Forge Ruins, the Faceless City and the Shrine of Six, one for each of the other eight regions. All twelve regions now have 20; the budget is 25.
- Reading: a Fork that sends the party off course on the Drifting Island adds an encounter and a cache, so a wrong landing can still pay.

## 2026-11-02 (implementation, Milestone 7aq): sixteen region events toward 19 each

- Sixteen events (480 in all): three for the Outer Dark, two each for the Beast Lands, the Barrows, the Deep Cold, the Pit, the Apostate Court and the Dragon Reaches, one for the Hollow Wood. Eight regions now have 19, the other four 18; the budget is 25.
- Reading: the Sleeping Queen wakes more often than not when her crown is taken (60%), at encounter level +2, since the crown is a tier-3 item.

## 2026-11-02 (implementation, Milestone 7ap): sixteen more region events

- Sixteen events (464 in all): three each for the Hollow Wood, the Drowned Marches, the Forge Ruins, the Faceless City and the Shrine of Six, one for the Apostate Court. Every region now has 16–18; the budget is 25.
- Reading: the Blank Portraits is an each_scion event (both options), since each Scion sees their own likeness.

## 2026-11-02 (implementation, Milestone 7ao): sixteen region events for the thinnest regions

- Sixteen events (448 in all): three each for the Beast Lands, the Deep Cold, the Pit and the Dragon Reaches, two each for the Apostate Court and the Outer Dark. Every region now has 15–17; the budget is 25.
- Readings: a Fork that sends the party "somewhere else entirely" adds two encounters (the schema's node kinds are encounter, event, camp and cache). Burning the Map of Nowhere lowers Doom by 1, the same size as the other events that lower it.

## 2026-11-02 (implementation, Milestone 7an: every card-type pool reaches 25) — implementer
- **Built** (content only). Sixteen events: the Trail of Coins, the Mad Hermit and the Lost One's Shadow (Rescue); the Fallen Watchtower, the Copper Creek, the Wild Horses and the Essence Moths (Resource); the Bone Pile, the Hunter's Moon and the Wounded Quarry (Hunt); and the Thorn Lion, the Hoarfrost Hermit, the Pit Gladiators, the Dragon Bard, the Echo Self and the Spirit Bear for the six thinnest regions. That makes 432 expedition events. Every card-type pool (Delve, Hunt, Pilgrimage, Rescue, Resource) and the general pool now meet HANDOFF §6; the twelve regions have 14 to 17 each and remain to fill.

## 2026-11-02 (implementation, Milestone 7am: Delve and Pilgrimage pools reach 25) — implementer
- **Built** (content only). Sixteen card-type events: the Sealed Vault and the Lowest Level (Delve); the Beggar Saint, the Vigil, the Pilgrims' Feast, the Stigmata and the Chained Pilgrims (Pilgrimage); the Ghost of the Lost, the Broken Bridge and the Last Letter (Rescue); the Beaver Dam, the Star Iron and the Mushroom Cellar (Resource); the Shed Scales, the Poachers and the Calling Horn (Hunt). That makes 416 expedition events. Delve and Pilgrimage meet HANDOFF §6's 25; Rescue and Hunt have 22, Resource 21.

## 2026-11-02 (implementation, Milestone 7al: a ninth round for the regions; 400 events) — implementer
- **Built** (content only). Sixteen events: the Vulture Tree, the Green Knight, the Mud Men, the Grave Digger, the Northern Lights, the Brass Bull, the Forge-Master's Ghost, the Rooftop Chase, the Confessional, the Six Stars, the Kobold Mine and the Unravelling (one for each region), the Lost One's Song and the Deserters for Rescues, the Sap Trees for Resource cards and the Quarry's Hide for Hunts. That makes 400 expedition events; every region has 13 to 17.
- **Reading:** the Green Knight's return a Year later would want a town event of its own; for now his promise only raises Doom, and the return is left for a later pass.

## 2026-11-02 (implementation, Milestone 7ak: an eighth round for the regions, Delves and Pilgrimages) — implementer
- **Built** (content only). Sixteen events: the Snake Charmer, the Hollow Oak, the Eelmen, the King's Barrow, the Ice Witch, the Hellhound, the Quench Pool, the Pickpocket, the Burning Heretic, the Offering Bowl, the Dragon-Bone Bridge and the Door in the Air (one for each region), the Crystal Cave and the Underground River for Delves, and the Pilgrim Ghost and the Relic Thieves for Pilgrimages. That makes 384 expedition events; every region has 12 to 16, Delve 23 and Pilgrimage 20.

## 2026-11-02 (implementation, Milestone 7aj: a seventh round for the regions) — implementer
- **Built** (content only). Sixteen events: the Lion Pride, the Spider Silk, the Heron King, the Bone Harp, the Frozen Army, the Demon Tailor, the Mold Room, the Name Thief, the Penitent Knight, the Choir Loft, the Wyvern Nest and the Mouth (one for each region), the Message in the Bark and the Ransomed One for Rescues, the Ruined Quarry for Resource cards and the Track in the Snow for Hunts. That makes 368 expedition events; every region has 11 to 15.

## 2026-11-02 (implementation, Milestone 7ai: card-type pools fill out) — implementer
- **Built** (content only). Sixteen card-type events: the Bloody Boot, the Cage Cart, the Witness and the Wounded Hound (Rescue); the Peat Bog, the Rival Miners, the Amber Cliff and the Hidden Spring (Resource); the Shed Antler, the Hunters' Shrine, the Lair Mouth and the Wounded Hunter (Hunt); the Bat Roost and the Stone Door (Delve); the Shrine of Feet and the False Prophet (Pilgrimage). That makes 352 expedition events: Delve 21, Pilgrimage 18, Hunt 17, Resource 16, Rescue 15.
- **Reading:** a few options here move Accord a point either way (sharing a seam with a rival House's miners, leaving a rival's wounded hunter behind), as other Houses' people are involved even though their Scions are not present.

## 2026-11-02 (implementation, Milestone 7ah: a sixth round for the regions, Pilgrimages and Delves) — implementer
- **Built** (content only). Sixteen events: the Horned Rider, the Fox Wedding, the Frog Prince, the Mourners, the Mammoth Graveyard, the Lava Ferry, the Clockwork Bird, the Lamplighter, the Relic Forger, the Seventh Door, the Dragon Hatchling and the Inverted Tower (one for each region), the Footwashers and the Last Mile for Pilgrimages, and the Echo Chamber and the Ghost Light for Delves. That makes 336 expedition events; every region has 10 to 14.
- **Reading:** the Lava Ferry, the Lamplighter and the Last Mile are whole `each_scion` events (every option is each Scion's own pick), as 7ag's test now requires.

## 2026-11-02 (implementation, Milestone 7ag: a fifth round for the regions, and whole each_scion events) — implementer
- **Built** (content only). Sixteen events: the Wolf Mother, the Witch's Hut, the Bog Bodies, the Tomb Robber's Map, the Snow Queen, the Soul Auction, the Rusted Titan, the Dung Heap Court, the Bishop's Offer, the Pool of Six, the Dragon Knights and the Last Lamp (one for each region), the Signal Fire and the Prisoner Exchange for Rescues, the Wild Orchard for Resource cards and the Quarry's Mate for Hunts. That makes 320 expedition events; every region has 9 to 13.
- **Fix.** The rules treat `each_scion` and `secret` as the way a whole event is put (every option has the rule), but six events from 7af and this batch gave one option `each_scion` beside voted ones, and choosing it crashed the reducer (the view test's campaign found it). Those options are now voted, with their effects on the whole party. `npm run content` now fails on an event that mixes either rule with others.

## 2026-11-02 (implementation, Milestone 7af: a fourth round for the regions, with two more secret choices) — implementer
- **Built** (content only). Sixteen events: the Stag Trial, the Lost Children, the Drowned Hoard, the Barrow Wight, the Frost Giant's Cup, the Devil's Contract, the Last Apprentice, the Mirror Maze, the Inquisitor, the Fasting Monks, the Wyrm Priest and the Starless Choir (one for each region), the Pilgrims' Bridge and the Saint's Bones for Pilgrimages, and the Cave-In and the Glowworm Cavern for Delves. That makes 304 expedition events; every region has 8 to 12.
- **Reading:** the Drowned Hoard and the Devil's Contract are secret choices (Q91): each House picks alone, and the outcome turns on whether any House took the selfish option. If every House tears up the Devil's Contract, Doom falls by one.

## 2026-11-02 (implementation, Milestone 7ae: a third round for the regions, and the ones who lag behind) — implementer
- **Built** (content only). Sixteen events: the Crow Counsel, the Weeping Willow, the Sinking Road, the Open Coffin, the White Bear, the Brimstone Lift, the Bellows' Breath, the House of Doors, the Relic Procession, the Six Masks, the Dragon's Shed Skin and the Silence (one for each region), the Lost One's Camp and the Captor's Deal for Rescues, the Salt Pans for Resource cards and the Rival Party for Hunts. That makes 288 expedition events; every region has 7 to 11.
- **Budget:** the lowest-Resilience and lowest-Speed rules 7ad added now have five uses each, so `npm run events` flags no rule.

## 2026-11-02 (implementation, Milestone 7ad: a second round for the regions, Pilgrimages and Delves) — implementer
- **Built** (content only). Sixteen events: the Boar King, the Moth Lantern, the Floating Market, the Bone Choir, the Ice Bridge, the Chain Gang, the Slag Golem, the Masked Judge, the Heretic's Bonfire, the Sixth Bell, the Scorched Village and the Hole in the Sky (one for each region), plus the Pilgrims' Well and the Hermit's Cave for Pilgrimages and the Flooded Gallery and the Singing Vein for Delves. That makes 272 expedition events; every region now has 6 to 10.
- **Reading:** two subject rules join the pool (the weakest Resilience and the lowest Speed, for a scene that falls on the one who lags behind); `npm run events` flags them until the next batches bring each to five uses.

## 2026-11-02 (implementation, Milestone 7ac: Rescue, Resource and Hunt cards get their own scenes) — implementer
- **Built** (content only). Sixteen card-type events: six for Rescue cards (the Torn Banner, the Ransom Note, the Survivor's Cache, the Lost One's Trade, the Echoing Voice, the Healer's Hut), five for Resource cards (the Quarry Face, the Timber Giants, the Ore Beast, the Essence Well, the Abandoned Mill) and five for Hunts (the Blood Trail, the Baited Snare, the Quarry's Den, the Hunter's Tale, the False Quarry). That makes 256 expedition events; Rescue has 7, Resource 10 and Hunt 11 against a goal of 25.
- **Reading:** a Rescue scene speaks of the Lost without naming them, since the rules do not yet pass the card's Lost Scions to an event; its options shorten the way to them (`skip`) or warn of what follows (`foresee`).

## 2026-11-02 (implementation, Milestone 7ab: one more event for every region, and every subject rule in use) — implementer
- **Built** (content only). Sixteen region events: the Old Bull (Beast Lands), the Bark Mask (Hollow Wood), the Eel Wife and the Net Mender (Drowned Marches), the Veteran's Barrow (Barrows), the Frozen Lake (Deep Cold), the Dice Pit (Pit), the Cold Anvil (Forge Ruins), the Face Trader and the Shooting Gallery (Faceless City), the Mother Superior and the Court Cartomancer (Apostate Court), the Silent Cell and the Two Candles (Shrine of Six), the Dragon's Tithe (Dragon Reaches) and the Backward Man (Outer Dark). That makes 240 expedition events.
- **Budget:** every subject rule is now used at least five times, as HANDOFF §6 asks; `npm run events` flags none. Each region now has 5 to 9 events against a goal of 25.
- **Reading:** an option keyed to a trait, a Tarot card, a Change or a hurt arm always names a fallback rule, so a party without such a Scion still has the option.

## 2026-11-02 (implementation, Milestone 7aa: the general pool reaches 150) — implementer
- **Built** (content only). Sixteen general expedition events: the Iron Maiden, the Archer's Wager, the Green Hand, the Widow's Tide, the Overgrown Throne, the Lamp on the Peak, the Old Soldiers, the Inn of the Changed, the Arrow Storm, the Shy Ghost, the Brave Man's Bridge, the Scrap Heap, the Dice of Houses, the Coward's Cave, the Altar of Scars and the Tide Bell. That makes 224 expedition events, 150 of them open to any card, which meets HANDOFF §6's general budget.
- **Reading:** these lean on the subject rules `npm run events` flagged as rarely used (a trait, a Tarot card, a Change, an old wound, fewest kills or expeditions, the House the dice pick), each with a fallback rule for a party that has no such Scion. Fewest kills and fewest expeditions now reach five uses; the per-pool fill will raise the rest.

## 2026-11-02 (implementation, Milestone 7z: sixteen more general events) — implementer
- **Built** (content only). Sixteen general expedition events: the Fallen Messenger, the Oathstone, the Chess Player, the Fallen Star, the Prison Cart, the Bridge of Light, the Sunken Road, the Lantern Procession, the Crown in the Mud, the Cold Cave, the Puppet Show, the Honest Merchant, the Black Dog, the Clear Spring, the Bandits' Toll and the Glass House. That makes 208 expedition events, 134 of them open to any card.
- **Reading:** each uses only effects and subject rules the rules already have.

## 2026-11-02 (implementation, Milestone 7y: sixteen general events, and one title per scene) — implementer
- **Built** (content only). Sixteen general expedition events: the Hollow Hill, the Ship on the Hill, the Sick Village, the Doppelganger, the Dancing Bear, the Storm, the Sleeping Knight, the Ogre's Kitchen, the Hedge Maze, the Widow's Lantern, the Stone Circle, the Thief in Camp, the World's Root, the Lost Patrol, the Well-Keeper and the Idle Golem. That makes 192 expedition events, 118 of them open to any card.
- **Test.** `npm run content` now fails when two expedition events share a title (ignoring case and a leading "The"), after 7x found three near-copies by hand; it caught a fourth in this batch (a Bone Market beside §9.7's), which became the Dancing Bear.

## 2026-11-02 (implementation, Milestone 7x: seventeen general events, three in place of near-copies) — implementer
- **Built** (content only). Seventeen general expedition events: the Ruined Watchtower, the Cursed Coin, the Abandoned Kennel, the Ferryman, the Painted Cave, the Starving Wolf, the Scholar's Tower, the Two Doors, the Bleeding Ground, the Sellswords, the Hedge Witch, the Ford, the Golden Cage, the Stopped Sundial, the Salt Flats, the Collector and the Howling Pass.
- **Fixed.** Three events from 7n and 7q (the Weeping Statue, the Mirror Pool, the Feast of Crows) shared their title and idea with §9.7's own Weeping Statue, Mirror Pool and Feast of Crows; they are removed, and the Salt Flats, the Collector and the Howling Pass take their places. That makes 176 expedition events, 102 of them open to any card.

## 2026-11-02 (implementation, Milestone 7w: events for the card types) — implementer
- **Built** (content only). Fourteen events drawn by card type rather than region, since an Event node draws from the card's pools (its region or its type) half the time: Delves (the Collapsed Stair, the Bad Air, the Listening Chamber, the Miners' Ghosts, which is also a Resource event), Hunts (the Quarry's Trail, the Old Hunters' Camp, the Bait, the Rival Hunter), Pilgrimages (the Pilgrim Road, the Penitent's Steps, the Relic Seller), Resource runs (the Rich Seam, the Old Stand) and the first Rescue event (the Lost One's Mark). That makes 162 expedition events.
- **Reading:** a Rescue card draws `rescue` events like any other type; they speak of following the Lost and never decide whether the Lost are found, which stays with the Rescue rules (§9.9).

## 2026-11-02 (implementation, Milestone 7v: fourteen more general events) — implementer
- **Built** (content only). Fourteen general expedition events: the Overturned Cart, the Struck Oak, the Singing Blade, the Honey Hall, the Ghost Caravan, the Blind Archer, the Glass Bridge, the Other Party, the Forgotten God, the Lame Horse, the Nest of Knives, the Last Dance, the Rust Moths and the Traveling Players. That makes 148 expedition events, 88 of them open to any card.
- **Reading:** each uses only effects and subject rules the rules already have. In the Traveling Players the cruel option (paying to cast a rival House as the villain) falls to the House highest in Standing and costs Accord, as sabotage that is visible but deniable.

## 2026-11-02 (implementation, Milestone 7u: a third event for each pool) — implementer
- **Built** (content only). Fourteen pool events, one more for each region and a fourth for the Pit and the Outer Dark, the two thinnest: the Pack Den, the Ring of Mushrooms, the Bog Light, the Grave Robbers, the Avalanche Bell, the Brimstone Spring, the Forge Spirit, the Mask Seller, the Procession, Six Pilgrims, the Wyrm Graveyard, the Unlit Stars, the Pit Brawl and the Door Out. That makes 134 expedition events.
- **Reading:** the Pack Den brings home a recruit (`house_improvement: recruit`): a pup raised in the House stands for a new follower, as that effect already allows.

## 2026-11-02 (implementation, Milestone 7t: the event pool report, and fourteen events for the quieter rules) — implementer
- **Built.** `npm run events` (`tools/events.ts`) reports the expedition event pool against HANDOFF §6's budget and lints: events per pool (≥ 150 general, ≥ 25 for each other pool), option tags, the share of outcome weight that can maim (≤ 2%; an injury roll maims on its table's devastating results), and how often each subject rule is used (≥ 5 times each). It is a report, not a test, while the pool is being filled; it becomes a test once the budget is met.
- **Built** (content). Fourteen general events written for the subject rules the report showed as rarely used: Falling Rocks, the Veterans' Shrine, the Field Hospital, the Proving Stone, the Hungry Doorway, the Watcher in the Trees, the Empty Feast, the Drawing of Lots, the Greenhorn's Chance, the Bridge of Names, the Simple Oracle, the Kin of the Changed, the Shrine of Trials and the Newcomer's Luck. That makes 120 expedition events, 74 of them open to any card. Maiming stays well under budget (about 0.3%).

## 2026-11-02 (implementation, Milestone 7s: the named items reach 120) — implementer
- **Built** (content only). The last twenty named items of the budget, which makes 120. Each pool now hides at least five of its own, from the Bloodhound Collar (Beast Lands) to the Voidstep Sabatons (Outer Dark and the Pit).
- **Reading:** six of them carry a real cost beside their gift, so a House has to want them: the Rootbound Plate (more Fire damage), the Chain of the Pit (hexed: Sanity −5 each battle), the Ring of the Kept Promise (Marked every battle), the Veil of Many Faces (lower max Sanity), the Hollow Crown (it whispers, queueing a trauma incident) and the Voidstep Sabatons (weaker against physical ailments).

## 2026-11-02 (implementation, Milestone 7r: twenty more named items) — implementer
- **Built** (content only). Twenty named items found in the otherworld, most of them shared between two pools that border each other in theme (the Lantern Shield in the Outer Dark and the Barrows, Tidebreaker in the Drowned Marches and the Deep Cold), a few kept to one pool (Frostbrand, the Dragonhide Boots, the Marsh-Lord's Circlet). That makes 100 named items.
- **Reading:** the Eye of the Deep pays for its sight with a weaker mind (brittle nerve); every value stays within its property's roll range.

## 2026-11-02 (implementation, Milestone 7q: fourteen more general events, with secret and each-Scion ones) — implementer
- **Built** (content only). Fourteen general expedition events: the One Rope and the Poisoned Well (secret: each House picks alone, and how it goes turns on whether another House betrayed the rest, Q91), the Echoing Hall and the Steaming Pool (each Scion chooses for themself), and the Thirsting Banner, the Beggar King, the Crooked Signpost, the Stranded Merchant, the Quiet Battlefield, the Dreaming Tent, the Glass Garden, the Old Soldier, the Feast of Crows and the Fortune Teller. That makes 106 expedition events, 60 of them open to any card.
- **Reading:** each uses only effects and subject rules the rules already have. The Beggar King asks the House lowest in Standing, and its cruel option falls to the highest, so a lead can cost Doom.

## 2026-11-02 (implementation, Milestone 7p: two more named items for each pool) — implementer
- **Built** (content only). Twenty-four named items found in the otherworld, two for each pool, so every region now hides at least three: for example the Alpha's Mantle and the Long Spear of the Hunt (Beast Lands), the Brimstone Plate (Pit), the Unfinished Blade (Forge Ruins), the Scale of the Old Wyrm (Dragon Reaches) and the Starless Blade (Outer Dark). That makes 80 named items.
- **Reading:** each has a property or two that make it worth carrying, and the strongest have a cost too: the Shroud of the Unquiet takes more Holy damage, the Brimstone Plate more Water, the Lantern That Remembers lowers max Sanity and the Starless Blade weakens its wielder's mind. Every value stays within its property's roll range.

## 2026-11-02 (implementation, Milestone 7o: a second event for each pool) — implementer
- **Built** (content only). A second pool event for each of the twelve regions: the White Stag (Beast Lands), the Hanging Wood (Hollow Wood), the Drowned Chapel (Drowned Marches), the Barrow Feast (Barrows), the Frozen Hunter (Deep Cold), the Bargain Pit (Pit), the Bellows Ghost (Forge Ruins), the Census Takers (Faceless City), the Heretic's Trial (Apostate Court), the Seventh Altar (Shrine of Six), the Wyrm Egg (Dragon Reaches) and the Still Traveler (Outer Dark). That makes 92 expedition events.
- **Reading:** each uses only effects the rules already have; the Still Traveler is the first event outside the arc to use `foresee`, as the rarest kind of luck in the Outer Dark.

## 2026-11-02 (implementation, Milestone 7n: fourteen more general events) — implementer
- **Built** (content only). Fourteen general expedition events, which can turn up on any card: the Toll Keeper, the Weeping Statue, the Lost Child, the Mirror Pool, the Rusted Army, the Merchant of Teeth, the Starving Pilgrims, the Warm Ashes, the Fallen Scion, the Whispering Well, the Bone Dice, the Red Rain, the Sleeping Giant and the Singing Skull. That makes 80 expedition events, 46 of them open to any card.
- **Reading:** each uses only effects the rules already have. Each has a careful option, a bold or reckless one, and a clever, kind or cruel one, so a party's temper shows in what it picks.

## 2026-11-02 (implementation, Milestone 7m: a pool event for each of the twelve regions) — implementer
- **Built** (content only). One expedition event of its own for each otherworld pool, so every region has a scene that can happen nowhere else: the Stampede (Beast Lands), the Singing Tree (Hollow Wood), the Ice Choir (Deep Cold), the Pit Market (Pit), the Vacant Star (Outer Dark), the Last Hoard (Dragon Reaches), the Masked Ball (Faceless City), the Empty Court (Apostate Court), the Sunken Bell (Drowned Marches), the Engine Heart (Forge Ruins), the Six Bowls (Shrine of Six) and the Open Grave (Barrows). That makes 66 expedition events.
- **Reading:** each uses only effects the rules already have, and draws at weight 3 within its pool's own level range, so it turns up about as often as a general event on that pool's cards. The SPEC budget (at least 150 general and 25 per pool) is still being filled.

## 2026-11-02 (implementation, Milestone 7l: the rest of §9.7's events) — implementer
- **Built** (content only, plus the `mend` effect). The 13 events in §9.7's table that were not yet in the game: the Trial of the Veteran, A Perfectly Preserved Library, Wolves at the Fire, the Rot That Thinks, the Hermit of the Gate, Footprints Leading Back, the Spider Queen's Court, the Chained Angel, the Prisoner Who Knows Your Name, the Burning Man, the Grinning Surgeon, the Count of the Dead and the Last Stair. That makes 54 expedition events.
- **New effect** `mend`: the subject's oldest lasting Moderate injury heals. It is used by the Grinning Surgeon.
- **Readings** (where the table names something the rules cannot do yet; each uses the nearest existing effect):
  - The Veteran's duel is a 55/45 roll: a blessing, Valor and XP, or a Body injury roll.
  - The wolves "joining the boss fight on your side" becomes Haste for the next battle.
  - The Hermit "revealing the boss's pattern" becomes Shell for the next battle; his lie becomes Slow.
  - Footprints Leading Back finds a lost campsite's gear (a Fine item) or a doppelganger ambush. It does not find Lost Scions, who come home only by Rescue cards (§9.9).
  - The Chained Angel's "unique fallen-angel Scion" is a recruit for the House.
  - The Count of the Dead's "dead Scion walks again" is a recruit, until a Grave-Touched return exists.
  - The Spider Queen's "offer a Ward" became tribute in Gold, since no rule yet names a Ward as the subject.
  - The Rot's "Alterer form unlocked" is a Sagacity growth.
  - "Most Holy affinity" is read as a Devout or Pious Hands Scion, falling back to the party's vote.
  - "Water affinity" is read as a Tidebound Scion, falling back to the highest Resilience.

## 2026-11-02 (implementation, Milestone 7k: The Gate's Reflection) — implementer
- **Built** (§9.7, §14.7, §14.7a; `withReflection` in `arc.ts`, `offerReflection` in `bargains.ts`, event `content/expedition/gates_reflection.json`, three `reflection` bargains). The final Year's chain ends with a `reflection` place just before the End Ruler. Arriving there:
  - Each House in the party is privately offered one of the Year 20 bargains: the Crowned Reflection (Renown and Lineage), the Glass Champion (a stat +3 on the House's best Scion), or the Rival's Reflection (a bane on a rival's Renown and Valor). Every one carries a Pact mark (the SPEC's [PROPOSED] "always carries one").
  - Each Scion's House chooses for them (`each_scion`). If they look, the House is told its Ascendancy as a number, with the Ambition counted (the SPEC's "Ambition revealed as a number"), and the Scion starts the final fight with Protect, and usually Regen too; 30% of the time the look also costs 20 Sanity. If they look away, they gain 15 Sanity.
- **Readings**:
  - The bargain is answered during the expedition, and the party waits on every House in it (`waiting`) before the Leader can press on. Every House present is offered one, so waiting on a House shows nothing about what it chose.
  - The SPEC has these bargains resolve during the End Ruler's last phase. Here a bargain is paid and settles as soon as it is accepted, which is still just before the final fight, so its stat or score lands before the boss. Resolving it inside the battle at 25% is left for the presentation pass, when a moment like that can be shown on screen.
  - Bots refuse, as everywhere.

## 2026-11-02 (implementation, Milestone 7j: cure items) — implementer
- **Built** (§11.2, §13.6, `cures.ts`; content: five named items with a `cure` in `content/named.json`). The Saint's Hand (a severed or mangled arm), the Clockwork Leg (a severed leg or shattered pelvis), the Seer's Eye (blindness or a lost eye; leaves the `hollow_eyes` look), Lethe Water (a shattered mind or the Thrall of the Rift) and the Surgeon's Kit (any one lasting Moderate result). The Nest won in Year 15 puts one of each into the haul, so the Houses draft them.
- **Readings**:
  - A cure is a named item on a charm base that cannot be worn, so the draft, deals, auctions and the Relics score all handle it as they do any Relic. Unlike other named items, it can be made more than once a campaign.
  - It is spent with a new Settlement Phase move, `cure` (item, person, optional injury), on any of the House's own who are at home: its Scions, Retired and Wards it hosts. Without a named injury it mends the oldest one it can. Bots spend a cure as soon as one of theirs needs it.
  - The Seer's Eye also mends a lost eye, and the Saint's Hand a mangled hand, since both are the same kind of wound. Lethe Water mends only the two Devastating sanity results.
  - Events and bosses that reward a cure come with the event fill; the `cure` field on a named item is all they need.

## 2026-11-02 (implementation, Milestone 7i: the great Arcana's Hunts) — implementer
- **Built** (§14.9, `arcanaHuntFor` and `huntArcana` in `arcana.ts`, numbers in `tuning.arcana`). The Tower, Death and the World carry a Hunt card of their own: a card the Gate deals in their boss's pool at level 8 or higher becomes that Arcana's Hunt 35% of the time, while it is unmet. The Arcana is the card's boss, shown on the Gate. Setting out meets it for the campaign (no Arcana node on the same chain); the kill marks a bearer of that Tarot with its trait and drops its Relic, as at a node.
- **Readings**:
  - The Hunt is dealt in the boss's pool whatever cards that pool usually deals (the Barrows deal no Hunts; Death's is the exception). Never on a Rescue, mandatory or forced card, and not on a card that already ends at an Idol.
  - It is fought as a boss at the card's level, like an Idol. A lost fight still uses the Arcana up, as a node does.

## 2026-11-02 (implementation, Milestone 7h: the last eight Arcana) — implementer
- **Built** (§14.9, content only). All 22 Major Arcana now have a node; a test checks the list against the Tarot.
  - Wheel of Fortune: the Temporal Snail (Outer Dark), slows and Stops everyone, hastens itself; trait Wheel-Turned, Relic the Clockwork Shell
  - Justice: the Lady of the Scales (Apostate Court), counters and reflects, sentences the marked; Even-Handed, the Feather Blade
  - the Hanged Man: the Hanged Shadow (Barrows), roots, confuses and drains Sanity; Seen from Below, the Gallows Cord
  - Temperance: the Undine (Drowned Marches, 2×2), freezes and burns together; Tempered, the Mixing Cups
  - the Devil: the Smiling Devil (Pit), charms and hexes the strongest, hellfire; Unsigned, the Devil's Fork
  - the Star: the Willbound Star (Outer Dark), starfall, blinding, hides to heal; Starlit, the Fallen Star
  - Judgement: the Last Trumpeter (Shrine of Six), a trumpet that deafens all, rises when hurt; Answered, the Last Trumpet
  - the World: Gaia, the World Mother (Dragon Reaches), slow and huge; Worldwalker (+1 passive budget), the World's Mantle
- **Readings**: SPEC's table names Maat and Mephistopheles; the bosses carry titles (the Lady of the Scales, the Smiling Devil) as the Idols do, and Gaia keeps her name (a Greek figure, like Thanatos). Every boss is won 100% by the simulator's party at levels 3, 6 and 8, losing 10–32% of HP. The Arcana Hunt cards for the Tower, Death and the World come next, as their own step.

## 2026-11-02 (implementation, Milestone 7g: eight more Arcana) — implementer
- **Built** (§14.9, content only: `content/arcana.json`, eight `content/bosses/arcana_*.json`, eight traits, eight named Relics). Fourteen of the 22 Major Arcana now have a mini-boss:
  - the High Priestess: the Veiled Priestess (Shrine of Six), silences and tides; trait Veiled Sight, Relic the Priestess's Veil
  - the Empress: the Empress of Thorns (Hollow Wood), roots, bleeds and a sleeping blossom storm; Thornblood, the Thorn Crown
  - the Emperor: the Iron Emperor (Apostate Court), marks the strongest and marches on every Front; Imperial Bearing, the Iron Sceptre
  - the Hierophant: the Calamity Priest (Faceless City), Sanity sermons; Heretic's Ear, the Calamity Bell
  - the Lovers: the Twin Tempters (Faceless City), charm the strongest; Heartwhole (Charm immune), the Twin Rings
  - the Chariot: the Siege Chariot (Forge Ruins), charges down the densest row; Unstoppable, the Iron Wheel
  - Strength: the Hero of Labors (Beast Lands), steels himself and shakes the ground; Laborer, the Lion's Hide
  - the Hermit: the Floating Monk (Deep Cold), hides, heals and Stops a row; Lanternbearer, the Hermit's Lantern
- **Reading**: each Arcana's trait is a small edge (a resist, a few % of a stat), the size of a common trait's, because it is earned once and kept for life. All eight bosses are won 100% by the simulator's party at levels 3, 6 and 8 (60 battles each), losing 6–38% of HP.

## 2026-11-02 (implementation, Milestone 7f: Idols, the first three) — implementer
- **Built** (§14.9, `idols.ts`, content `content/idols.json`, numbers in `tuning.idol`). Three Idols, each with a two-phase boss tagged `idol`, an offer event (pool `idol`, never drawn by chance) and a Lore artifact Relic:
  - the Thunderer (Shrine of Six)
  - the Lord Below (Barrows)
  - the Weigher of Hearts (Barrows)
- **How an Idol is met**: a Pilgrimage card of level 6+ ends at one of its pool's unmet Idols 60% of the time. The Idol is the card's boss, so the Gate shows it, and its offer is the node just before it.
- **Readings**:
  - The offer has three answers:
    - **Kneel**: pay the price (Sanity) for the blessing. The kneeling Houses lose Renown, and the expedition ends in triumph with the Idol unfought.
    - **Refuse**: the Idol is the boss.
    - **Take the gift and refuse the price**: the Leader's gamble, and a fight either way.
  - Killing an Idol pays each House in the party 10 Valor and 6 Renown. Renown stands in for Piety until Q92 is answered.
  - An Idol is met once a campaign. Bots kneel (the cautious option).
- **Done in 7bc**: the other three Idols (Q93).

## 2026-11-02 (implementation, Milestone 7e: Arcana nodes, the first six) — implementer
- **Built** (§14.9, `arcana.ts`, content `content/arcana.json`, numbers in `tuning.arcana`):
  - Six of the 22 Arcana, each with its boss, the trait it grants and its Relic: the Fool, the Magician, Death, the Tower, the Moon and the Sun.
  - The Tower is the Stone Colossus, the forge's existing boss. Its Relic, the Tower Stone, also falls the first time it is beaten as the Forge Ruins boss.
  - Five new two-phase bosses, tagged `arcana`, which never end a card as a pool's boss.
  - Six new traits, weight 0 and so gained only from an Arcana kill.
  - Six new named Relics; the named item count is now 32.
- **Readings**:
  - When the chain is rolled at departure, it holds an Arcana node 30% of the time if a Scion of a still-unmet Arcana is in the party (that Arcana). Otherwise the chance is 6%, for any unmet Arcana.
  - An Arcana is met once a campaign, whether the party wins or not. It is never met on a mandatory or forced card.
  - The node sits at a random place before the boss. It is fought as a boss at the card's level, without the +1 a card's boss gets ("elite-tier").
  - On the kill, every bearer of that Tarot still marching gains the trait, and the Relic goes into the haul (lost on a wipe).
  - The spec's "that Scion is the subject of the node's event" is read as the trait reward for now. A pre-fight event per Arcana can come with the event fill.
- Chains now take their raid and Arcana rolls from the same random stream as the rest of the chain.
- **Not yet**: the other 16 Arcana, and Hunt cards of their own for the Tower, Death and the World at level 8+.

## 2026-11-02 (implementation, Milestone 7d: Hunt quarries and the bestiary) — implementer
- **Built** (§14.9, `hunt.ts`, content `content/quarries.json`, numbers in `tuning.hunt`):
  - Eighteen named quarries, three for each pool that deals Hunt cards.
  - A Hunt card names one of its pool's living quarries, nearest the card's level, and one Encounter of its chain becomes the quarry's **Lair**. If the chain has no Encounter, the Lair goes before the boss.
  - In the Lair, the quarry leads a normal Encounter of its kin. It is a level up, with 150% HP, and has one trick:
    - Enrage: it starts enraged.
    - Ambush: the Lair opens with an ambush.
    - Call the Pack: two more fodder join.
  - The trophy is Valor for each House in the party, plus materials into the haul (lost on a wipe like the rest).
  - A slain quarry is never named again that campaign.
- **Bestiary**: kills by enemy id for the whole campaign, open to every House in `view`, with each slain quarry beside the Houses that took it.
  - **Reading**: the first kill of an enemy, by anyone, is a new entry and gives 1 Lore to each House in that fight (§3.4: bestiary entries score Lore).
  - Weakness and pattern after 3 kills is the screens' job, from the counts.
- **Not yet**: the Seat cosmetic for a trophy; dragons as Dragon Reaches quarries use the pool's Dragon and Dark Wyrm, not the named-boss dragons; Arcana Hunt cards (7e).

## 2026-11-02 (implementation, Milestone 7c: Dark Bargains) — implementer
- **Built** (§14.7a, `bargains.ts`, content `content/bargains.json`, numbers in `tuning.bargain`):
  - Eleven offers: nine at Omens, two from the Crown.
  - A House is offered one at Omens 8% of Years from Year 2, at most twice a campaign, so about 1.5 each. Pious and Ink-and-Seal Houses are offered half as often.
  - Each House gets a Crown offer when the Cursed King kneels (the Year 10 assault won).
  - A `bargain` move accepts or refuses. A bane names a rival House. Whatever is unanswered at the seal fades, refused.
  - Bots always refuse.
- **Readings**:
  - The price is paid on accepting, whatever then comes.
  - The hidden roll is 60% as promised, 25% nothing, 15% twisted. A twisted boon comes at half (an item one tier lower). A twisted bane strikes the bargainer's own House.
  - Demon-Blooded, Cursed Line and Old Blood of Kings move 15 points from "nothing" to "as promised".
  - Grudge-Holders' banes are 1.5× as strong.
  - A bane's victim reads only the offer's `misfortune` line (ruined buildings still show on the Town Map as any damage does). The bargainer reads the same line whether the bane struck or came to nothing, so neither House can be sure.
  - A Watchtower at L3 has a 25% chance to hear that some House struck a bargain, never which.
  - Pact marks: 50% on Omens offers and 75% on the Crown's. Each mark takes 25% of the kingdom's mean Ascendancy off the House's final score, which is about one Standing tier. Marks are shown to everyone only once the campaign is over.
  - Pious Houses do not lose Piety yet, since no Piety track exists.
- **Not yet**:
  - The Year 20 bargain (*The Gate's Reflection*, always marked) needs a step after the final assault and before the score.
  - Expedition `house_private` bargains (the Idol, the Sealed Card, the Mi-go) come with their events.
  - Some banes wait on systems that do not exist yet: illness for a Year, and a halved Crisis pledge.

## 2026-11-02 (implementation, Milestone 7b: the mandatory arc's stakes) — implementer
- **Built** (§14.7, `arc.ts`, numbers in `tuning.arc`):
  - Year 5 won: the Bastion of the Gate can be built (`unlockedBy` on a project). Before then the Commons cannot fund it.
  - Year 10 lost: every later expedition's chain gains one `raid` node before its boss, an Encounter drawn from the Apostate Court.
  - Year 15 lost: the Devastation adds Doom 40 instead of 25 (Walls still soften it), and the Outer Dark's fodder and swarms join every other pool's fights, Sorties included. Year 15 won: Doom −20.
- **Readings**:
  - "Doom +40" replaces the Devastation's own Doom; it does not add to it.
  - The Bastion's shield is on every Scion at the start of **each** battle of the final assault, 20% of their HP.
  - Its "one free retreat" is read as: once, a lost battle of the final assault does not wipe the party. It falls back, makes camp, and goes on; a boss that beat it waits to be fought again. (The final assault cannot turn back, so a plain retreat would be no use.)
- **Not yet**:
  - The Year 15 win's cure items wait for cure items themselves (§11.2), which do not exist yet.
  - The Crown's Dark Bargain waits for Milestone 7c.
  - The Throne cosmetic waits for the screens.

## 2026-11-02 (implementation, Milestone 7a: named items) — implementer
- **Content**: `content/named.json` (schema `schemas/named.schema.json`) holds 26 named items so far, toward the ≥120 of HANDOFF §6: the arc's three (the Gatebreaker's Horn from the Siege Beast, the Crown from the Cursed King, the Mother's Cord from the Unknown Mother), one for each of nine bosses, and at least one hidden in every pool. Each is a base with fixed properties (§13.4), Relic tier, at the level found or its own minimum.
- **Readings**:
  - A named item exists once a campaign. It is marked made (flag `named_<id>`) when it is minted, so a haul lost on a wipe loses it for good.
  - A boss drops its own named item the first time it falls (`bossLoot`), on top of the usual haul.
  - A Fine-or-better find (Cache or haul) is one of the pool's unmade named items `loot.namedPct` (15%) of the time, once the expedition's level reaches the item's minimum.
  - An artifact (an item with a `score` line) adds its points to that category for the House holding it, on top of what it scores as a Relic (§3.4).

## 2026-11-02 (implementation, tuning pass 3: the middle Years) — implementer
- **Seen**: after pass 2, bot campaigns still fell at the mandatory Years 5 and 10. The best Scions stood near 2.5L there, not the 3L reference, and an 8-Scion mandatory party is half fresh promotions.
- **Knobs**:
  - `enemies.soften` now runs through every level: 0.5, 0.55, 0.6, 0.65, 0.7, 0.7, 0.75, 0.75, 0.8, 0.8 at L1–10.
  - Base XP is 40 a battle and 150 an expedition (catch-up stays +50% a level below 3L).
  - Bots send no Sortie of fewer than two Scions (`sortie.botMin`); a lone Scion rests instead.
- **Campaign simulator**: `npm run sim:campaign -- [--houses H] [--runs N] [--seed S] [--short] [--each]` plays whole bot campaigns. It reports how they ended, expeditions by result (mandatory ones apart), and the best four Scions' average level by Year.
- **Result**, 27 bot campaigns from 1 to 4 Houses: 5 won (none before). About half of all expeditions triumph. The best Scions average about 9 at Year 5, 14–21 at Year 10 and 14–25 at Year 15, which is about §6.6's "20–30 by Year 20" for those who live. The usual loss now is the Year 20 assault on the rift, then Doom at Year 15 or Accord. Bots are cautious and never play battles by hand, so people should do better. Numbers to revisit when battles are playable.

## 2026-11-02 (implementation, tuning pass 2: the first Years) — implementer
- **Seen**: bot parties of level-1 Scions lost most L1 fights the simulator said they win. The simulator's party is level 3L with Fine gear and spent JP; the campaign's had Crude gear, no abilities, and a Vagabond or Gambler starting with a knife in the Back line, where it cannot reach and only Defends.
- **Starting kit**: each Job names its `starter` weapon in `jobs.json` (a Vagabond's bow, a Gambler's crossbow, a Minstrel's instrument). New Scions, at founding or promotion, start with `progression.startJp` (150) JP in their Job, enough for a first ability or two. Reading: §6.5 is silent on starting JP.
- **Softer first levels**: enemy HP and damage × `enemies.soften` (0.5, 0.6, 0.7, 0.8, 0.9 at L1–5, then 1), bosses included. Starting Scions are level 1 (§6.2), and the 3L reference (§14.2) would expect level 3 at L1. The §14.2 formulas are unchanged; this multiplier comes after them.
- **Catch-up XP** (FFT-like): battle and expedition XP gain `progression.catchUpPct` (50%) for each level a Scion stands below 3L. Base XP raised to 25 a battle and 100 an expedition. Training's reference stays 135.
- **The Rift Gate** always offers one card for 4 at the bottom of the Year's band (`gate.floorCard`).
- **Bot judgment**:
  - The bot picks the card nearest the level its Scions can take, ⌊(best Scions' average level + 2) ÷ 3⌋, with a card above that counting double. It goes after its own Lost only when that card is not above its level.
  - The bot Leader turns back only when half the party is out or has two or more broken locations, or a Scion's Sanity is nearly gone.
- **Items** handed out later (loot, shop lots, auctions) are filed in id order, as a save restores them.
- **Result** in bot campaigns (8 two-House, 4 one-House, 4 four-House): about 40% of expeditions triumph (was 10%). The best Scions average level 6–7 by Year 5 (was 1). Campaigns still fall around Year 14–15: the mandatory Years 5 and 10 are a cliff, and bots don't train or send proper Sorties. One two-House campaign reached Year 20 with Scions near level 26. These come next.

## 2026-11-02 (implementation, tuning pass 1: readying Scions in town) — implementer
- **Why**: in two-House bot campaigns every Scion was still level 1 in Year 15 and the city fell. Four causes: Houses had no move to spend JP or put on gear, so loot sat in the stash and JP piled up unspent; bots chased their own Lost on Rescue cards above their level; bots turned back after one battle; and bosses at the end of a chain beat parties already worn down. This PR fixes the first; the rest follow.
- **Readying moves** (§12.1, §13.1, `outfit.ts`), Settlement Phase only and not once sealed (on an expedition Jobs, passives and gear are locked, §9.2): `learn` (an ability of the primary Job, paid in its JP), `take_job`, `secondary` (or none), `passive` on/off within the budget, `equip`, `unequip`. A House readies its own Scions and the Wards it hosts, Retired ones included.
- **Readings**: changing Job sends gear the new Job may not wear back to the stash. A cursed item will not come off and cannot be equipped over (§13.5). Abilities whose system is not built yet can still be bought (they count towards mastery) but do nothing yet; bots skip them.
- **The bot** buys the cheapest ability it can afford (actives first at a price), equips bought passives while the budget allows, takes a secondary set when it has one, and wears the best stashed item in each slot it fits (tier, then item level).
- **Simulator**: `npm run sim -- --scion N` (or `3L-2`) fights at a chosen Scion level instead of 3L, and `--curve` prints win rates by Scion level and expedition level.

## 2026-11-02 (implementation, Milestone 6n: 2×4 expeditions) — implementer
- **Two parties** (§9.3, `split.ts`): at departure a 2×4 card's eight are dealt into two parties of four by House, so a House with two or more Scions is in both. The voted Leader's party walks first and the Leader is the expedition's. Reading: the other party's Leader is its most travelled Scion, with no second vote, to keep the phase short.
- **The ways**: each party rolls its own chain of N nodes (§9.3's N), with a **Gate** halfway and the **meeting place** at the end. The boss comes after, fought by everyone left.
- **The Gates** (reading of "the lever on the far side"): the first party's Gate opens once the second party reaches its own Gate; the second's opens once the first is through. A party at a sealed Gate waits, and control passes, so the parties alternate A, B, A, B. A party at the meeting place waits for the other. A Gate never waits on a party that is gone or already at the meeting place.
- **One party at a time**: the walking party is the one events, battles, Camps and Caches happen to. Reading: a leader-targeted event picks the walking party's Leader, since the first-named may be on the other way.
- **Turning back or falling** ends only that party. The fallen follow §9.9 (half Lost); the ones who turned back go home and still draft the haul if the expedition brings it home. The other party goes on alone. With both gone, the expedition ends as turned back if either party did, else wiped.
- **Events**: a Fork never drops a Gate and a skip never passes one.
- **Not built**: the full 3×8 grid for the united boss fight (the eight line up in their Job columns as an 8-card does).

## 2026-11-02 (Barrow Knight) — Josh
- The Change first written as the Hollow Knight is the **Barrow Knight** (`barrow_knight`): "Hollow Knight" is another game's name. → GLOSSARY, SPEC §9.6–9.7

## 2026-11-02 (implementation, Milestone 6m: forced expeditions) — implementer
- **Forcing events** (§3.2) are town events with `forces: { pool, size? }`: The Raiders' Nest (the Beast Lands), The Taken Child (the Hollow Wood), The Sick Well (the Drowned Marches). They are never drawn in the Omens. Reading, so that the Watchtower can foreshadow one a Year ahead: each Year there is a 10% chance (`tuning.gate.forced.pct`, first pass) that one is queued, hidden, on the timeline for the next Year. The Watchtower reads hidden entries, so its House sees which event is coming; everyone else sees "?" for that Year.
- **Limits**: at most two a campaign, each forcing event at most once, never for a Year before Year 3, a mandatory Year, or past the end. A forcing event due goes ahead of any other event due in the same Year, so it never slips.
- **The forced Year**: the forcing event opens in the Omens like any settlement event (a vote on how the town prepares). The Rift Gate offers only its card: type `forced`, its pool, a level in both the Year's band and the pool's range, 4 Scions unless the event says 8.
- **Failure**: turning back, a wipe, or no one going counts as failing it. That is the lesser Devastation already in `devastate(s, "forced")`: one building ruined, Accord (or Unrest) −10, Doom +10. Bots never turn back from one, as with a mandatory card.
- **Seen in play**: 12 two-House bot campaigns met 5 forced expeditions and failed 4 of them. That is the known early-wipe problem, left for the tuning pass.

## 2026-11-02 (implementation, Milestone 6l: Changes) — implementer
- **Changes** (§9.6, `content/changes.json`): Barrow Knight, Marsh Thing, Seraph Husk and Wyrmling. A Change's stats are its level-1 numbers grown by its own growths to the Scion's level. It wipes the Scion's traits (blessings too), injuries and look, and keeps name, House, Tarot, level, JP, learned Jobs and Loyalty.
- **What a Change can do**, all data:
  - `mods` ride into battle like a trait's (wards, immunities, Poisoning attackers, Regen, one-cell moves, Fire attacks, claws);
  - `job` fixes the Job (the Barrow Knight is a Knight and can take no other);
  - `slots` are the gear slots left (a Wyrmling has no hands; the Barrow Knight's armor is its own head, body, arms and legs);
  - `barred` Year assignments (the Barrow Knight and the Wyrmling cannot use the Chapel);
  - `upkeep` paid from the host House's Stores at each Reckoning. Short of it, the Scion loses 25% of their Sanity ceiling (`tuning.change.hungerSanityPct`, first pass).
- Reading: "no healing from Holy" is a −50% to healing received for the Barrow Knight, because no heal has an element yet. Changes take one cell for now; a two-cell Wyrmling waits for the party's 2×4 grid.
- **The effect** is `change` (an id), not `transform`, after Josh's word. `unchange` gives the old body back. Reading: the old body returns grown by the levels gained while Changed, with its old traits, injuries and Job. A second Change replaces the first, and the body kept is still the one they were born in.
- **Events** can pick a Changed Scion: `scion:changed` and `scion:change:<id>` (§9.6: "some Forms count as a unique Scion").
- **Everyone sees** a Scion's Change (`PersonView.change`); nobody sees the body it replaced.
- New events: The Armor That Walks (the Barrows), The Sinking Mother (the Drowned Marches), The Choir Missing a Voice (the Shrine of Six), The Egg That Hums (the Dragon Reaches), The Unmaking Spring (general; it reverses a Change).
- **Save version 13**: people carry `change` and the body it replaced.

## 2026-11-02 (implementation, Milestone 6k: the Lost and Rescue cards) — implementer
- **The Lost** (§9.9): a Scion left behind (a wipe, or a `scion_lost` effect) carries `lost`: the Year, and the pool and level of the expedition that left them.
- **Rescue cards**: from the next Year, the Rift Gate adds a Rescue card for each place Scions were Lost, beside its usual 2–3 cards. A Rescue card is size 4, at that pool and level, and holds all the Scions Lost there. Mandatory Years offer only the arc's card. A won Rescue brings them home as Scions, still without the gear they lost. A bot House votes for the card that holds its own Lost.
- **The death clock**: a Lost Scion not found by the second Reckoning after they were left is counted among the dead in their House's Chronicle (cause "lost"). Reading: Rescue cards come in the two Years between.
- **Save version 12**: people carry `blessed` (6h) and `lost`, and the history counters gained `retired`.
- **Change** (Josh, 2026-11-02): a Scion's permanent transformation is a Change; Form stays the Alterer's word. → GLOSSARY

## 2026-11-02 (implementation, Milestone 6j: Sorties) — implementer
- **Sorties** (§6.11) are a Year assignment, `sortie`, with the Sortie's id (`content/sorties.json`). Four are written, from §6.11's list: Patrol the walls, Hunt the marsh, Escort a caravan, Dig the old mine.
  - Each House runs one Sortie a Year, with up to four Scions or Retired. Recruits do not go.
  - A Scion fielded on the expedition goes there instead of on the Sortie.
- **When**: reading, every House's Sortie resolves as the expedition comes home, before the Reckoning.
- **The fights**: 1–2 gambit battles from the Sortie's pool, a level under the Year's band (`tuning.sortie`). Injuries are capped at Moderate: a worse roll lands on the table's next milder result (`Battle.injuryCap`), so nobody dies on a Sortie. A lost battle ends it, and the Scions limp home.
- **Rewards** (about a quarter of an expedition):
  - XP per battle won;
  - 25 JP for each Scion if every battle is won;
  - the pool's finds to the House per battle won;
  - some Gold or Valor by Sortie.
- **Bots**: a bot Scion with no training slot and no injury goes on Patrol the walls.
- **Not built yet**: per-Scion gambit lists (Sortie Scions fight with their Job's default gambits, as expedition battles do), the Arena's +50% and Mild cap, the Kennels' beasts, and injuries that forbid Sorties.

## 2026-11-02 (implementation, Milestone 6i: secret events) — implementer
- **`secret`** (§9.4, Q91): an event whose options are all `secret` is put to the Houses present. Each picks unseen: the view shows another House's pick only as chosen (−2) until every pick is in.
- At the reveal, the log names every House's choice. Each pick then happens to that House's own Scions in the party, its finds to that House.
- An outcome may carry `when`: `{ "any": option }` (another House picked it) or `{ "none": option }` (no other House did). Only the fitting outcomes are drawn from; if none fits, the plain ones are.
- New events: the Hoard in the Hollow, the Informer's Offer.

## 2026-11-02 (treasure as a pool of shares) — Josh
- **Treasure goes to one pool and Houses claim "shares" of it**: gear, a resource or an artifact, in a randomized House order. This replaces 6e's even split of materials (remainder to the Commons) and its lowest-Standing-first order. → SPEC §9.10, GLOSSARY "Draft"
- Implementer's reading: each item is one share, and each material is split into one bundle per drafting House (fewer when there is too little). The order is random, then snakes back as before, so no House picks twice running at the turn. The bot takes the share it values most (`tuning.loot.botWorth`). Gear is still drafted blind.

## 2026-11-02 (implementation, Milestone 6h: blessings and House improvements) — implementer
- **`blessing`**: a trait held for a time. The trait is added as any trait is, and `Person.blessed` counts the Reckonings it has left: `years: 1` lasts through the next Year and fades at its Reckoning. A trait already held is not blessed again. Gaining the same trait for good makes it stay.
- **`house_improvement`**:
  - `recruit` gives the subject's House a recruit.
  - `building` raises one of its built buildings a level, below the top.
  - `shop` raises one built Commons shop a tier, for everyone, up to 3.
  - Reading: when the party chose together, the recruit or building goes to a random House present (as town effects do with no subject House).
- New events: the Child in the Well, the Roadside Shrine, the Lost Caravan.

## 2026-11-02 (implementation, Milestone 6g: each Scion's choice and Forks) — implementer
- **`each_scion`** (§9.4): an event whose options are all `each_scion` is put to every Scion in the party. Their House picks for each of them, and nothing resolves until every pick is in. Then each Scion meets the outcome of their own pick, drawn for them alone. The `decide` move carries the Scion's id.
- **Forks** (§9.3): a `fork` effect passes by the next `drop` places and puts `add` places next. It never touches the boss, and the way ahead stays hidden. New events: the Mirror Pool (each Scion), the Twins, the Rift Scar and the Hidden Trapdoor (Forks).
- `secret` events wait on Q91.

## 2026-11-02 (implementation, Milestone 6f: the rest of the event rules and lasting effects) — implementer
- **Rules added** (`events.ts`):
  - `scion:heaviest_gear` (gear weight), `scion:most_open_slots`, `scion:tarot:<card>`, `scion:trait:<tag>` (a trait id or tag), `scion:injured:<location|any>` and `scion:retired_once`.
  - `house:trait:<tag>` and `house:random`.
- Reading: a rule that may fit nobody can name a fallback, `a|b` ("scion:injured:arms|scion:lowest:might", the Altar of Hands' "else lowest Might"). When nothing fits, the whole party is the subject, as §9.4 says for `trait`. Ties go to the first fielded. `retired_once` reads a new history counter that retiring adds to.
- **Effects added:**
  - `stat` (permanent base) and `growth` (hundredths; `all` is every stat but Speed).
  - `trait` (`+id` / `-id`; a gained trait replaces one of its group), `curse` (a random trait tagged cursed) and `tarot` (redrawn, and no longer reversed).
  - `status` (an ailment on the subject at the start of the next battle only), `loyalty` (Wards only), `scion_lost` (as in a wipe).
  - `item` (a found item of a tier: to the subject's House, into the draft when the party is the subject) and `timeline` (a town event queued N Years on, for the subject's House).
- Still to come: `each_scion` and `secret` events, Forks, `blessing` (timed traits), `transform`, `house_improvement`.
- 11 new events from §9.7's list and in its spirit (23 in all).

## 2026-11-02 (implementation, Milestone 6e: loot and the draft) — implementer
- **The haul** (`loot.ts`): everything found on the way (Encounter drops, Caches, the boss) rides home with the party and is shared out when it comes home, won or turned back (§9.9: "returns with everything carried so far"). A wipe loses it. Event finds still land at once, by §9.10's subject rule.
- **Drop tables** are per pool (`content/pools.json` `drops`, first pass): each material's % per roll and Essence's. A won Encounter rolls once and has a 10% chance of an item (Common, Fine at 20% + 5% × level). Common materials come 1 + level/3 at a time, Essence 1 + level/4, rare materials one.
- **Caches**: 1–2 items, Fine or Masterwork (5% × level), and two rolls on the table. Reading: one Cache in six is trapped, and until the Mimic has its enemy entry a trap is an ambush a level above the card; the party gets the Cache only if it wins.
- **Bosses**: one Masterwork item per House still in the party plus one, and three rolls on the table. Relics wait for named-item content.
- **Sharing out**: materials split evenly between the Houses with a Scion still in the party, the remainder to the Commons (§9.10). Reading: "a House with no Scion on the expedition does not draft" counts the Scions still marching at the end, so a House whose Scions all died or were Lost drafts nothing.
- **The draft**: lowest Standing tier first, ties at random, snake order, one pick per item until the haul is gone. Alone, a House takes everything. Found items are drafted **blind** (§13.4): the view hides their properties, showing base and tier only, until Identify exists with the Scriptorium. The bot takes the highest tier, preferring something one of its Scions can wear.
- Card completion rewards by type (Resource, Delve, Hunt…) are not built yet.

## 2026-11-02 (Q90 answered) — Josh
- **Who picks an expedition event's option: the party votes; the option's rule names who it happens to.** Every House with someone in the party votes. A tie goes to the Leader's House.
- **Only settlement ties cost Accord; expedition ties do not** (Josh, same day). Reading: settlement ties are votes in the Settlement Phase (Commons votes, town events, the Rift Gate's card) and keep −3. Expedition Phase ties are free: event options go to the Leader's House, the Leader vote to the most travelled Scion. → SPEC §8.1, §9.2, §9.4 The rule (`leader`, `scion:most_expeditions`, `house:lowest_standing`…) chooses the subject: the Scion or House the effects fall on. `each_scion` and `secret` events keep their own way of choosing. → SPEC §9.4

## 2026-11-02 (implementation, Milestone 6d: expedition events) — implementer
- **The engine** (`events.ts`, content under `content/expedition/`, `schemas/expedition.schema.json`):
  - An Event node draws an event in its level band whose requirements hold, never one met already this expedition. Half the time it comes from the card's own pools (its pool id or its type), else from the general pool.
  - The Houses present vote, per Q90. The outcome is drawn by weight.
- **Rules built:** `vote` (the whole party), `leader`, `scion:random`, `scion:most|fewest_expeditions|kills|healing|targeted`, `scion:highest|lowest:<stat or sanity>`, `house:lowest|highest_standing` (by Ascendancy; that House's Scions in the party are the subject). Ties among Scions go to the first fielded. Still to come: `each_scion`, `secret`, `scion:heaviest_gear|most_open_slots|tarot|trait|injured|retired_once`, `house:trait`.
- **Effects built:**
  - Sanity, Durability and MP as % of max; Durability can be on one location, and 0 Breaks it.
  - XP and JP.
  - A forced injury roll: a lasting result stays; Death or a Mortal wound kills, since there is no battle end to wait for.
  - Resources and score: to the subject's House, or to the Commons (resources) and every House present (score) when the whole party is the subject (§9.10).
  - Accord, Doom, flags.
  - `skip` (passes nodes, never the boss), `encounter` (a battle now, optionally Ambush/Surprise or levels up), `retreat`.
  - Still to come: status, stat, growth, trait, tarot, blessing, curse, transform, item, house_improvement, loyalty, fork, timeline, scion_lost.
- **Content:** 12 events, mostly from §9.7's table. Each option is tagged for balancing. A Leader killed by an event is replaced as in battle; a party killed to the last Scion is wiped.
- **Bots** choose a `cautious` option where there is one, else the first.
- **A Crisis's "the next expedition must wait"** (`expedition_delayed`, Milestone 4e) now keeps the Rift Gate shut for the Year, and the flag is spent.
- **Tuning waits for events and loot.** 45% of nodes are events, and they will heal, pay XP and give gear. So the level-curve pass from 6c comes after loot (6e), not before.

## 2026-11-02 (implementation, Milestone 6c: the chain, walked) — implementer
- **The chain** (`journey.ts`, §9.3): rolled at departure, N = 4 + level/2 nodes (+2 mandatory) by the decided weights, then the boss. The view shows only the nodes passed and the chain's length.
- **Walking it:** the Leader's House presses on (`press_on`) or turns back (`retreat`, any node but the boss). A Leader who dies or is Lost is replaced by the most travelled Scion still marching. Reading: §9.9's "vote if the Leader is incapacitated" is left for when battles are played by hand.
- **Battles are fought by gambits for now** (the simulator's `decide`), on both sides; playing them by hand is a later step of this milestone. Party layout: each Scion in their Job's column. HP refills between battles; Durability, Broken locations, Sanity, MP and this-expedition injury effects carry (§7.3: "they carry across the expedition, like MP"). Lasting injuries go on the person with their Years; the dead leave their House for its Chronicle (the birth House's), their gear in the host's stash; a Catatonic Scion sits out the rest of the expedition.
- **Rewards so far:** every battle won pays the survivors `battleXp`/`battleJp`, the finish `expeditionXp`/`expeditionJp` (§6.6, §12.1 numbers). Valor (first pass, `tuning.journey.valor`): +1 per Scion per battle won, +5 per Scion for the boss, through `creditWard` so Wards share it; a retreat costs each House present 3 Valor.
- **Coming home** (§9.9): turned back keeps what was carried; a wipe leaves each surviving Scion Lost at 50% (the Rescue card and the two-Year death clock come with Rescues). A mandatory card that is retreated from, wiped or left unmanned is failed: Devastation; Year 20's ends the campaign.
- **Bosses:** the arc's for mandatory cards; otherwise a boss of the card's pool within 2 levels of it (not the arc's, not a later form). Reading: a pool with no boss near the level ends in an Encounter a level above the card's.
- **Encounter levels:** a pool fields its own enemies at the nearest level it has, scaled to the fight's level (reading: the Pit has no L3 enemies, but Year 5's Tide at the Walls is a Pit warband at L3).
- **Events and Caches are passed through** with a line in the log until the event engine (6d) and loot (6e) exist.
- **Bots:** the Gate vote takes the lowest-level card the Houses' Scions could fill; the Leader turns back once a Scion is lost, Broken, or under 15 Sanity, never from a mandatory card.
- **Simulator finding (to tune next):** with the decided starting numbers, bot Houses are wiped out. Starting Scions are level 1, and §14.2 expects level 3L. A level-1 party wins about 100% of L1 encounters, about 90% at L2 and about 45% at L3. The Year 1–4 band reaches L3, and Year 5's mandatory card is L3. Parties wipe before they earn XP, and training cannot raise anyone above the House's best minus 3, so no one levels. Bot campaigns end in Years 10–15. Tests of the settlement bots now run with the Gate shut (`ashore` in testing.ts). The next PR is a tuning pass on this curve.

## 2026-11-02 (implementation, Milestone 6b: the party and its Leader) — implementer
- **The Expedition Phase now waits on the Houses** (`expedition.ts`, §9.2). At the seal the chosen card's seats (4, or 8 for an 8 or 2×4 card) are shared among the Houses with able Scions: equally, the spare seats to the House with the fewest expeditions attended (`House.attended`), then by a rotation that moves each Year. Reading: "8 seats: double" means equal shares doubled, so three Houses on an 8-card get 3/3/2, not 4/2/2. No House gets more seats than it has able Scions; the rest pass on in the same order.
- **Fielding** (`field {people}`): each House names its own Scions (a Ward counts as its host's). Naming fewer declines the rest; declined seats pass to the Houses that filled theirs and have Scions to spare, who are asked again; a House that declined is not offered more. Reading: only Scions are fielded; a Retired Scion is reinstated in the Settlement Phase first (§6.12 says Retired are freely fieldable, and reinstating costs nothing).
- **Seats left empty.** §9.2 says the card cannot depart and the Houses choose another. Reading for now: the card does not depart and no expedition goes that Year (a second Gate vote can come later if play wants it). A mandatory card departs with whoever came.
- **The Leader** (`lead {person}`): every House votes, in the open, for a Scion in the party. A tie costs Accord −3 and goes to the Scion with the most expeditions (then the oldest record). One Scion, or one House, needs no vote. The Leader's House gains Renown (`tuning.expedition.leaderRenown`, first pass 2), the Leader's `led` count rises, and every Scion in the party counts an expedition.
- **Bots** field their highest-level Scions (fewest injuries first among equals) and vote for their own best Scion in the party.
- **Tests' still Years:** `calm` (testing.ts) also shuts the Rift Gate, so economy tests don't stop for a muster; `sealYear` seals and lets the bots field and vote.
- **Not yet:** the party goes nowhere. Departure leads straight to the Reckoning; the chain, its nodes and the battles are 6c on. No save change: `expedition` and `attended` are plain state.

## 2026-11-01 (implementation, Milestone 6a: the Rift Gate's cards) — implementer
- **The offer** (`gate.ts`, §9.1): when the Year opens, the Gate deals 2–3 cards (`tuning.gate.cards`) from different pools whose level range meets the Year's band; each card's level is rolled inside both, its type from the pool's own card types, its party size by weight (first pass: 4 at 70%, 8 at 20%, 2×4 at 10%). The short campaign reads its band and arc by Year-of-20, as Crises do.
- **Mandatory Years.** Reading: §9.1 says "plus the mandatory one when due", but a mandatory expedition is do-or-die and only one expedition departs a Year, so in a mandatory Year the Gate offers the arc's card alone and there is no vote. The arc is fixed and in order (§14.7, `tuning.gate.arc`): the Siege Beast (L3, the Pit), the Cursed King (L6, the Barrows), the Unknown Mother (L8) and the End Ruler (L10), each in its boss's pool; both campaign lengths walk it in order. Mandatory cards take 8 Scions (reading: the arc's bosses fill the full grid and the stakes are the whole settlement's).
- **The vote** (`pick_card`, Settlement Phase): open, changeable until the House seals. At the seal the most votes take the card; a tie costs Accord −3 and goes to the card of the highest-Renown House among the tied voters (§9.1); no votes at all take the first card. The view shows the cards and votes to everyone.
- **The bot** votes for the lowest level on offer (cautious, like its combat).
- **Not yet:** nobody departs. The Year's log names the chosen card and the Reckoning follows; seats, the Leader and the chain are 6b on. Forced expeditions, the Observatory's preview and "Houses may pick a card above band" (no above-band cards are dealt yet) come with them. No save change: `gate` is plain state, and a save taken mid-Settlement before this restores with no Gate, which takes no card.

## 2026-11-01 (implementation, Milestone 5g: the Retired and Fallen Houses) — implementer
- **Retire and reinstate** (`lifecycle.ts`, §6.12):
  - `retire` and `reinstate` are free Settlement moves on the House's own people.
  - A Retired Scion's worn gear goes back to the stash, and they pay half upkeep.
  - Reinstating brings a Retired Scion back to Scion, with their injuries.
  - Teaching (Retired or a master as Mentor) was already in Milestone 4's assignments.
  - Forced retirement from a Devastating injury comes with campaign injuries (Milestone 6).
- **Fallen Houses** (§6.13):
  - A House is Fallen with no Scion, recruit or Retired hosted, shown on its public record (`fallen`).
  - Its Lineage is 0, since there is no one to count. It keeps voting, pledging, dealing and building, and a Ward or a recruit event can rebuild it.
  - If every House is Fallen when a mandatory expedition's Year closes, the campaign is lost.
- **Waiting:**
  - Mentor loans in deals and the two-Year trained recruit promoted at level 3 with a Mentor's passive (§6.12, PROPOSED).
  - The Chronicle of the dead and its Lineage. These come with expedition deaths in Milestone 6.

## 2026-11-01 (implementation, Milestone 5f: Wards and Loyalty) — implementer
- **Wards in deals** (`wards.ts`, §6.9): a deal side may list `wards`, Scions of the giving House.
  - On acceptance the Scion moves to the host. Their worn gear stays in the giver's stash, except a cursed piece, which goes with them and becomes the host's (per batch 10: the host outfits Wards, cursed items travel with the Ward).
  - Loyalty starts at 40: 20 if the birth House has Bad Blood, 60 with a Hound-Loyal host.
  - A Ward may not be given back to their birth House within 3 Years. They may be given to a third House only once Sworn, and then keep their Loyalty.
  - Going home ends the wardship.
  - The bot never gives a Ward and values receiving one like 40 Gold.
- **Loyalty** is hidden. Only a host with Insight 3 sees it, in the person's view.
- **The Reckoning's Ward step** (`wardYear`): first-pass numbers in `tuning.wards`.
  - Below 50, a 25% chance each Year (20% less with a Hound-Loyal host) that the birth House reads one secret of the host's in its own notes: exact Gold and Debt, exact Ascendancy, or the size of the recruit pool.
  - A Crisis pledge cannot leak yet, because the Crisis is settled before the Reckoning.
  - At 10 or less, a 50% chance each Year that the Ward slips home, publicly.
  - At 80 or more the Ward is Sworn: no leaks, no split.
- **Score split** (`creditWard`): Valor and Lore a Ward earns go to the host at Loyalty % and to the birth House for the rest. The Expedition Phase calls it in Milestone 6.
- **Waiting on expeditions:** the Year's Loyalty changes (fielded with good gear, saved or injured on the host's expedition, fielded while Retired, withheld in a Crisis). So does the Estranged Ward's one sabotage, a Crisis pledge quietly halved. Hostages (solo) come with events.
- **Save version 11:** a person's `wardSince` is saved.

## 2026-11-01 (implementation, Milestone 5e: promotion and the Tarot) — implementer
- **Promotion** (`promotion.ts`, §6.5, first-pass numbers in `tuning.promotion`): a Settlement move, `promote` (recruit, base Job).
  - It costs 20 Gold and a ceremony slot: one a Year, two with a Chapel.
  - The Scion keeps any level training gave them. Their Tarot becomes visible to everyone, as a Scion's does.
  - Reading: the House outfits a new Scion with plain starting gear (a weapon, body and head armor, as at the start), since the spec has no other way to arm them and a bare Scion is useless.
  - The bot promotes its best recruit (stats plus growths) into the base Job its top stat suits. It does so while it has fewer Scions than its target (8/5/4/4 by House count) and can still pay two Years of upkeep.
- **The Tarot's bonuses** (`content/tarot.json` `mods`, `tarotMods`) ride into battle.
  - The Fool's Evasion, the Magician's MP, the High Priestess's Sanity, the Empress's healing, the Hierophant's Holy, the Chariot's −5 CT a cell, Strength's +2 Might, the Wheel's crit, Justice's counter, the Devil's Dark/Holy, the Star's MP each pulse, the Moon's mental resistance, the Sun's Blind immunity and Holy.
  - The World's +1 passive point goes to the passive budget.
  - Conditional cards wait as text until the systems they name exist: the Emperor, the Lovers, the Hermit, the Hanged Man, Death, Temperance, the Tower and Judgement.
- **Reversed** (Superstitious, 25% at generation): each bonus becomes the same loss, and an immunity becomes nothing.
- Renamed the individual trait Superstitious to **Omen-Watcher** so it does not share a name with the House flaw.

## 2026-11-01 (implementation, Milestone 5d: individual traits) — implementer
- **The trait set** (`content/traits.json`, `schemas/traits.schema.json`): 55 traits.
  - §6.7's 30, counting each listed Curse as its own trait, plus 25 new first-pass ones in the same pattern (Hardy/Frail, Stout-Hearted/Brittle Mind, Keen-Eyed, Cold-Blooded/Tidebound, Stone-Steady/Windborn…), toward the target of 60.
  - Each has flavor and crunch, battle `mods`, event `tags`, a generation `weight`, a `group` and an `element`.
  - Weight 0 means the trait is gained, never rolled: Veteran of the Rift, Touched by the Deep, Grafted, Grit-Marked and the Curses.
  - A `group` keeps opposites apart (never Fleet and Sluggish). An `element` is rolled twice as often for a House aligned with it (§5.6, `tuning.recruits.traits.alignedWeight`).
- **Generation** (`rollTraits`, §6.3): first the House's innate traits by their chance (Fleet of Foot: 30% Fleet; Fae Changeling: 50%), then the table up to 1–3 traits in all (50/35/15%, first pass).
- **In battle** (`carriedMods`) traits add their mods.
  - Readings: "Dual wield penalty removed" is Dual Wield Mastery. Lucky rerolls a miss, like the Lucky property: §6.7 says a failed injury roll, but injury rolls have no failure to reroll yet.
  - Tag-only effects wait on events or later systems: Bleeder, Berserker, Steady, Nightmares, Clumsy, Cruel, the stealth, charm and intimidation options, and the Curses' Withering and Hunger.
- **Tests:**
  - The assignment tests now measure Sanity against `caps` (the ceiling, traits included).
  - The Short-campaign test uses a seed the bots win, since seed 3 now loses its Accord in Year 9. Bots losing a campaign is a legal outcome; tuning will look at it.

## 2026-11-01 (implementation, Milestone 5c: founding the Houses) — implementer
- **A founding phase before Year 1** (`founding.ts`, §5.1).
  - Every seat starts on a themed Random House draft: name and motto, colors, emblem, Seat, element, a valid set of traits, and two Ambitions dealt in secret.
  - The moves are `design` (change any parts, checked against every rule), `random_house` (reroll a step, or the whole House) and `swear` (keep Ambition 0 or 1). `unseal` takes an oath back until the last House swears.
  - When every House has sworn, its starting Scions and recruits are born with its blood, Debt-Ridden takes its debt, and Year 1's Omens open.
  - Bots swear the draft they were dealt and keep the first Ambition; if another House has sworn under their primary color, they reroll their colors first.
- **Trait rules** [DECIDED §5.7]: 2 Majors, 2 Minors, a Major Flaw and a Minor Flaw; or a Bloodline in place of one Major and the Major Flaw. No duplicates. Elemental Bane must name an element, and no other trait may.
  - A Random House takes a Bloodline 25% of the time (`tuning.founding.bloodlinePct`, PROPOSED). Its traits are drawn evenly within each kind; theming traits by element is left for later.
- **Readings:**
  - The ten §5.1 steps are one screen each in the client (Milestone 8). The rules take a whole or partial design in one move, so Back is only the client's.
  - Only sworn Houses reserve a primary color (later pickers see it greyed). A Random House avoids every other draft's color.
  - The profanity filter is Vibe Pulse's, applied at the port (Milestone 9).
  - The look of the line (§5.8) waits on the sprite generator.
  - The theme is a free id of up to 40 letters until the music list exists.
- **Tests:** `calm()` now also strips the Houses' traits and starting debt, so exact-amount tests keep the plain rules' numbers.
- The standalone client shows the draft's traits (Flavor or Crunch), Random House, Reroll traits, and one Swear button per dealt Ambition. Save version stays 10: saves are only taken in the Settlement Phase.

## 2026-11-01 (implementation, Milestone 5b: House traits in the economy) — implementer
- **What the economy reads now** (`econ`, `byPct` in `houses.ts`):
  - Income % moves the House's Gold income only (Deep Coffers +20, Poor Lands −20). Grain income stays as it is, so a poor House is not also starved.
  - Upkeep % moves the Gold upkeep (Thrifty, Gluttonous, Wyrm-Blooded's Treasury upkeep). The bot's upkeep reserve uses the same `upkeepDue`.
  - Debt-Ridden starts with 60 Gold of Debt and pays 10% interest on Debt each Year.
  - Light-Fingered Servants take 5% (rounded up) of every store each Reckoning.
  - Barren rolls for arrivals only in even Years. Many-Branched Tree gets a second roll in even Years. The recruit pool cap moves by `pool` (Old Blood of Kings +1, Bad Blood −1).
  - Haunted Halls raises the House-event chance by 25 points.
  - Patrons of the Guilds pays 10% less at the shops' list price; sealed bids are unchanged.
  - Scholarly pays 20% less for the Scriptorium.
  - Fond of Wine adds 10 points to Sanity recovery in town.
  - Score % moves a category's total, earned and held alike (Old Blood's Lineage, Silver Tongues' Intrigue, Craven Legacy's Valor).
  - Job XP % moves the JP a Scion earns in that Job from training, study and the University ("Job XP" read as JP, since XP is not per Job).
  - Effects on a person (Sanity, JP) follow their birth House. Effects on the treasury follow the House itself.
- **Debts are repaid** (§8.10 step 1, "debts and interest"): after upkeep, the Year's Gold pays down whatever Debt it can, including Debt from unpaid upkeep. Reading: the spec has Debt but no way to clear it, and a House should not carry a debt it could pay.
- **Still waiting:** crafting costs (Forge-Born) until crafting exists; the earlier shop tier, Debt-Ridden's default and the Creditors Call event, Superstitious' reversed Tarot, and innate Fleet, with promotion and individual traits. Save version stays 10.

## 2026-11-01 (implementation, Q89: private House events) — implementer
- **A House event is its House's own** (Josh, Q89: private, with a hint). Only that House sees it among the pending events, and its title and outcome go to the House's own notes (`state.notes`, the viewer's `mine.notes`), not the public log. Everyone else reads "House X has troubles at home." in the log, and on the timeline a House event to come shows its Year and House with "?" for the event. Spectators see only the hints. Readings: what the event does that is public anyway (a damaged building on the Town Map, Accord, Doom) stays visible; a Watchtower or the Observatory does not reveal another House's events, since privacy is a different thing from a hidden entry. Notes, like the log, are not saved; save version stays 10.

## 2026-11-01 (implementation, Milestone 5a: House traits) — implementer
- **The trait set** (`content/house_traits.json`, `schemas/house_traits.schema.json`): 20 Majors, 24 Minors, 15 Major Flaws, 14 Minor Flaws and 10 Bloodlines, each with §5.2's `flavor` and `crunch` lines and §5.3's effect kinds as data: battle `mods`, recruit `growth` (% of the rolled rate; `all` is every stat but Speed), `jobXp`, `economy`, `score`, `innate` (individual-trait odds), event `tags` and `look` weights. §5.7's lists are the source, with new traits in the same pattern; Minors and Minor Flaws are still short of §5.7's targets (30 and 20), content to add later. Effects a later system owns (events, injuries' tables, sprites, individual traits) are tags or knobs nobody reads yet.
- **`houseEffects`** (`houses.ts`) sums a House's traits and element into one record. Battle mods ride with every person **born** to the House (`person.house`), wherever they are hosted: a Ward fights with their own blood. §5.6 numbers in `tuning.houses.element`: aligned +25 to its element and −25 to the opposite, its spells −10% MP; Unaligned +5 to physical and mental resistance, which every ailment's resistance adds. Elemental Bane stores its named element on the House (`house.bane`), −50.
- **New battle keys:** `restCt` (Wait and Defend both: Iron Discipline's 60 → 50), `ctStart` (Slow to Wake's −20 CT; a battle's start may go below 0), `rangedAccuracy`, `meleeDrainPct` (on a melee weapon's hit), `maxMpPct`, `spellMp.<element>`. Readings: "Wait/Defend costs 50 CT" is −10 on each; "bow and thrown accuracy +10%" is +10 to the hit chance, like every accuracy mod.
- **Recruits:** a House's growth % scales each rolled growth rate after the roll, so seeds draw the same people as before.
- **Town ceilings** (`caps`): the Year's MP refill, the Chapel's and the rest's Sanity and Sanity events now fill to the ceiling a battle sets (injuries, passives, birth House, worn gear), not the bare formula, so no Scion starts a battle short of a full bar.
- **Not yet read:** economy, score and Job XP knobs (5b), individual traits such as innate Fleet, and the Tarot's reversal odds (with promotion). Battles in the campaign arrive in Milestone 6 and pass the birth House then; the simulator's `realParty` takes one now.

## 2026-11-01 (implementation, Milestone 4i: scoring, the timeline, Devastation) — implementer
- **Scoring** (`score.ts`, first pass in `tuning.scoring`): the four categories a House *holds* are counted live; the four it *earns* add up in `house.score` as they happen. Lineage: 2 per Scion or Retired, 1 per recruit, +1 per 5 levels, +0/1/2/4 by potential, +2 per Ward hosted (the host House scores the Ward; heirs come with Milestone 5). Treasury: a point per 10 Gold of Gold − Debt + stores (a material 1 Gold a unit, a rare material 10), times the Vault. Holdings: building levels. Relics: 10 per Relic-tier item and 5 per named item the House owns, worn or stashed. Renown (projects, Crises, votes won, public deals) and Intrigue (deals honored) are in; Valor and Lore come with expeditions and the bestiary (Milestone 6–7). Standing still follows Q85's default.
- **The timeline** (`timeline.ts`): an event's `timeline` effect queues a town event N Years out, for the House it touched, optionally `hidden`. When its Year comes it fires in the Omens and takes the draw it stands in for: a settlement event replaces that Year's settlement draw, a House event that House's roll; a second one due for the same slot waits a Year. Hidden entries show as "?" (their Year only); a House with a Watchtower sees them, and the Rift Observatory shows them to everyone. Reading: §8.7 says a Watchtower "reveals" hidden entries without a level, so any level does. The Observatory foreshadows mandatory expeditions 3 Years ahead instead of 2.
- **Devastation** (`devastate`, §3.3 PROPOSED numbers in `tuning.devastation`): 1–3 House building levels ruined at random across the whole settlement, every store (each House's and the Commons') loses 25%, the next recruit arrivals are cancelled, Accord (or Unrest) −20, Doom +25. A failed forced expedition (§3.2): one level, Accord −10, Doom +10, the stores kept. Walls ruin one level fewer and take 5 off the Doom per level, for both. Reading: Walls soften forced failures too, since the spec counts a forced expedition as mandatory for its Year. Nothing calls it yet: the Expedition Phase (Milestone 6) does when a mandatory or forced expedition fails or retreats; Year 20's failure ends the campaign there.
- **Not in Milestone 4:** forced expeditions themselves (an event that forces one, the two-per-campaign limit, the Watchtower's one-Year warning) and the Watchtower's preview of next Year's event, both with the Rift Gate in Milestone 6. No state change; save version stays 10.

## 2026-11-01 (implementation, Milestone 4h: shops and auctions) — implementer
- **Shops** (`market.ts`): the Armorer (armor and shields), Weaponsmith (weapons and thrown) and Curio Dealer (accessories, plus one magic item a Year of Fine or better) stock lots each Year once built, seeded, replacing last Year's. Stock tier 1 when built; expedition finds raise it to 2 and 3 (Milestone 6, `commons.shopTiers`). The Apothecary, Beastmonger and Fence wait for consumables, summon upgrades and loot.
- **First-pass numbers** (`tuning.shops`): 3/4/5 lots by stock tier; quality odds by tier (tier 1: 70% Common, 30% Fine; tier 2: 30/55/15 with Masterwork; tier 3: 50% Fine, 40% Masterwork, 10% Relic); item level ⌈Year ÷ 2⌉ of a 20-Year campaign; list price 10/20/45/100/220 by tier × (1 + 0.2 per item level above 1).
- **Auctions** [DECIDED]: Masterwork, Relic and Quickening / Multi-hit / Massive-crits goods take sealed bids (`bid`, at least the list price, replaceable); at the seal one bidder pays the list price, several pay the highest bid, a tie costs Accord −3 and goes to the higher Renown. A bid the House can no longer cover at the seal is void. Bids are private; the winner and price are public in the log.
- **A House's own lot** (`auction`, a stashed item and a reserve): it leaves the stash until the seal; the highest bid at or above the reserve buys it and pays the seller (even a lone bidder pays the bid); unsold, it comes home. The Commons' auctions of items won by vote, and the Watchtower L3's look at the second bidder, come when items can fall to the Commons and a private log exists.
- **The bot** neither buys nor bids yet; it will once it can judge gear (Milestone 5/6 outfitting). Save version 10.

## 2026-11-01 (implementation, Milestone 4g: deals) — implementer
- **Deals** (`deals.ts`) [DECIDED: instant]: a House offers (`offer`: what it gives and what it asks, Gold, materials and stashed items), the other accepts or declines, the maker may withdraw (`decline` either way). An accepted deal executes at once; both sides are checked again at acceptance, and offers that can no longer be paid fall away. Offers lapse at the seal. Wards, Mentor loans and facility use join with Milestone 5.
- **Readings:** only stashed (unworn) items can be traded; a House may have 6 offers out at once (implementation default). Private deals are seen only by the two Houses; a public deal is logged and seen by all.
- **Score, first pass:** every deal honored is +1 Intrigue to each side (§3.4 "deals honored"); a public deal is also +1 Renown to each (§8.9).
- **Solo:** no deals (§8.9: NPC dealings come through events).
- **The bot** never offers; it accepts a trade when it gets at least as much as it gives (a unit of Gold or material each 1, an item 20) and can pay, and declines otherwise. Save version 9.

## 2026-11-01 (implementation, Milestone 4f: the Omens and town events) — implementer
- **The Omens** draw one settlement event every Year from all eligible settlement events by weight; the six Crises carry about 40% of that weight (§8.8). Each House draws a House event at 50% (`tuning.omens.houseEventPct`). The Watchtower, Haunted Halls and the like will move these odds when their systems exist.
- **Sixteen events to start**, from §8.8's tables where the systems exist: the Plague Cart, A Stranger at the Gate, the Eclipse, Bread and Circuses, the Debt Collector, the Night of Open Doors, A Saint's Bones, the Mold in the Granary, the Rebellious Commons and the Market Caravan; House events the Cousin's Claim, Portrait Gallery, the Forge Sings, Feast of the Dead, the Suitor and the Locked Wing. Events that need Tarots, traits, Wards or items (the Rift Whispers, Tithe of the Pale Saint, the Ward's Request…) come with Milestones 5–7. Every option is tagged (§9.5).
- **Rules** (`omens.ts`): `vote` (the vote engine; solo, the House decides), `most_gold`, `least_gold`, `least_grain` (added for the Mold in the Granary, as §8.8 words it), `most_scions`, `random_house`, `led_last` (random until expeditions name a Leader), `tarot:<card>` (the bearer's House, else random), `house:trait:<tag>` (else a vote), `each_house` and `secret`. A single chooser's outcome falls on its House; a vote's on the settlement (an effect with no target hits a random House).
- **Readings:** choices are made during the Settlement Phase; a House that has not chosen when the Year is sealed takes the cautious option (the first tagged cautious, else the last). Choices are open except under `secret`, where other Houses see only that a House has chosen; all are revealed together in the log, and an event can say what follows when no House, or every House, picks an option (Bread and Circuses).
- **House events are public**, like everything the spec does not mark hidden. Asked as Q89; since answered: private, with a hint (see the Q89 entry above).
- **The bot** takes a kind option it can afford (it is co-operative), else the cautious one, and votes the same way.
- **Test switch:** the campaign flag `calm` stills the Omens, for tests and tuning runs that measure exact amounts. Save version 8.

## 2026-11-01 (implementation, Milestone 4e: Crises) — implementer
- **Town events are content** (`content/town/<id>.json`, `schemas/town.schema.json`, indexed by `npm run gen:content`), in one format for settlement and House events: scope, weight, Years (of a 20-Year campaign; Short doubles the Year), `requires` predicates, a resolution `rule`, and for a Crisis its Need, optional temptation and four bands. Effects so far: Accord, Doom, resources (a House, each, a random one, or the Commons), ruined building levels, lost recruits, Sanity %, score, flags and timeline entries.
- **Six Crises:** the Hungry Winter and the Breach in the Wall from §8.8, plus the Fever Wards, Raiders at the Ford, the Bridge Gives Way and Fire in the Lower Town. Their Needs use only what Houses can make before expeditions (no Essence).
- **Resolution** [DECIDED, numbers first pass]: result = pledged ÷ Need, each resource counting up to its own Need, ± a hidden swing of 20 points, less each temptation's penalty (15–20 points per House that gave in); Triumph ≥100, Holds 75–99, Falters 50–74, Calamity <50. A full pledge therefore always Holds at least; a Triumph needs luck or over-giving. Pledges are spent whatever the result.
- **The Need scales** with the Year band (×1 to Year 6, ×1.5 to 13, ×2 after) and with the kingdom's income against four Houses' (§4.3), so a solo House faces about half the Need.
- **Hidden information:** each House sees only its own pledge and whether it gave in; everyone sees the Need, and afterwards the totals and the band in the log. The swing is never shown. Renown is granted by each House's pledge (1 per 10 units), privately.
- **Until the other town events exist**, a Crisis is drawn 40% of Years (§8.8's share), as `tuning.crises.pct`.
- **The bot** pledges its fair share of each resource (Need ÷ Houses) while keeping a Year's upkeep, and never gives in to a temptation. Bot campaigns can now be lost to Crises (one seed in six with two Houses breaks Accord by Year 12). Save version 7.

## 2026-11-01 (implementation, Milestone 4d: votes on the Commons) — implementer
- **Votes** (`votes.ts`): a House proposes spending the Commons' stock on a shared project (`propose`), and every House votes (`vote`). The most votes win. A tie costs Accord −3 (softened by the Court of Peers) and goes to the highest-Renown House among those who voted for a tied option, seat order breaking a Renown tie [DECIDED tie rule; the among-voters part is the reading].
- **Readings:** votes are cast in the open (the view shows each House's choice); one vote is open at a time; each House may propose once a Year (implementation default, so a refused proposal is not repeated every move); an open vote settles when all have voted or when the Year is sealed, those who did not vote abstaining; nobody voting means no. A sealed House may still vote. Solo, a proposal is the House's own decision.
- **Renown:** +1 for each House on the winning side (§3.4 "votes won"), first pass.
- **The bot** proposes the first project on its list the Commons can help, and votes yes on its list's projects. In a bot campaign the tithe now raises 2–3 shared projects over 20 Years before expeditions bring materials. Save version 6.

## 2026-11-01 (implementation, Milestone 4c: shared projects) — implementer
- **Shared projects are content** (`content/projects.json`, schema): §8.5's twelve plus §8.6's six shops, which need the Great Market first. Each level is priced as a House building of a tier (Walls: tiers 1, 2, 3) × 1.3 (`tuning.commons.costMult`, §8.5 PROPOSED).
- **Pledges** (`pledge` move) are public and final: they take only what the project still needs, by resource, and a project's level stands at the Reckoning of the Year it is fully paid. Renown: 1 point per 10 units pledged (Gold and materials alike), first pass.
- **Effects in now:** Great Market +10 Gold per House per Year (tithed like income); Granary Grain upkeep −20%; Cathedral Sanity +25% in town and +2 Chapel slots for every House (reading: a House without a Chapel worships in the Cathedral); Aqueduct raises every House's Infirmary a level; Beacon and Hall of Petitions L1 each raise the arrival chance by 25%; University: unlimited Study and 100 JP a Year for every Scion in town; Court of Peers cuts Accord losses by 25% and, solo, raises the track by 10 when it stands (reading: §8.5's "Unrest −10" means ten points less unrest). Walls, the Observatory, Arena, Bastion and Mausoleum wait for the systems they touch (Devastation, expeditions, Sorties, Lore).
- **The bot** pledges what it has beyond two Years of upkeep and a stock for its own buildings, to the first open project on its list, up to twice its fair share. Without expeditions Timber is scarce, so bot projects are slow until the tithe can be spent by vote (next step). Save version 5.

## 2026-11-01 (implementation, Milestone 4b: Year assignments) — implementer
- **Assignments** (§8.3): Rest, Chapel, Infirmary, Train, Teach, Study, Work and Guard, with §8.3's slots (`tuning.assignments`). Expedition, Sortie and Special arrive with Milestone 6 and the events. An assignment **carries over from Year to Year** until changed (reading: the screen keeps the cards where they were).
- **Who may take what:** recruits may Rest, Train or Work; Scions and the Retired anything; only the Retired or a Scion who has mastered a Job may Teach. A Mentor teaches 2 students a mastered Job; a Mentor who stops teaching leaves the students training alone.
- **At the Reckoning:** injuries tick down; an Infirmary slot takes one more Year off the longest Moderate injury; a Chapel slot restores Sanity fully and ends Moderate results of the Sanity table. Sanity: idle +10%, Rest +25%, and Chapel L1 adds +25% for everyone of the House in town (reading: §8.4's "Sanity +25% per Year in town" is the building's own effect, like the Cathedral's).
- **Training numbers, first pass:** a normal expedition's XP is taken as 135 (the finish plus about five battles). Under a Mentor: 60% of it, below the Mentor's level, and 300 JP in the Mentor's Job. Alone: 30%, at most 3 levels below the House's best Scion, and 150 JP in the current Job. Never past level 20. Study: 150 JP. Training Ground L2: students +50% JP.
- **Work** adds 4 to a producer's output (one worker each); the tithe applies to it.
- **Hidden information:** a House sees only its own assignments (`view().mine.assign`). Reading: recruits are private (§6.9) and the spec does not say others' Scion assignments are public, so none are shown until Josh says otherwise.
- **The bot** plans from who its people are, not what they are doing, so its plan holds still: the hurt to the Infirmary, Sanity under half to the Chapel, those who can teach to the Training Ground, recruits to producers, the rest training or resting. Save version 4.

## 2026-11-01 (implementation, Milestone 4a: House buildings) — implementer
- **Buildings are content** (`content/buildings.json`, `schemas/buildings.schema.json`): the 16 House buildings of §8.4 with their level texts, each in a cost class. The rare materials of §8.1 live there too.
- **Costs by class, first pass** (`tuning.town.costs`): the standard row is §8.4's example (L1 20 Timber + 20 Gold; L2 30 Timber + 20 Stone + 40 Gold; L3 40 Stone + 20 Iron + 80 Gold). Producers are "cheap" at about half; the Vault, Shrine and Crypt are "expensive", and L3 of those also takes 10 Essence.
- **Reading:** a build is paid when started and stands at the Reckoning (step 2), so producers pay out from the next Reckoning. A build can be taken back the same Year for a full refund. One build a Year; Masons' Guild (2) waits for traits in Milestone 5.
- **Producer output, the Shrine's Essence and the Mine's rare materials are income**, so the Commons takes its 10% tithe from them (§8.1 "every House's income"). The Vault's interest (L2) is on Gold held before the Year's income.
- **Implementation default:** each House starts with 30 Timber and 10 Stone (scaled like income), so Year 1 can start a building before expeditions bring materials (Milestone 6).
- **Holdings** score 3 points a building level; the Vault adds its 10/20/30% to Treasury. Both are first pass.
- **Other buildings' effects** are read by their own systems by level (Insight already reads the Scriptorium); they come with assignments (4b), events (4d) and later milestones.
- **The settlement bot** keeps a reserve of a Year's Gold upkeep and builds along a fixed plan (materials, then the Infirmary, Chapel, Training Ground and Scriptorium), a Farm first when the House cannot feed itself. Save version 3 (Houses' `works`).

## 2026-11-01 (implementation, Milestone 3x: the Overlord; Q87 answered) — implementer
- **Q87 answered by Josh (decision card, 2026-11-01): Durability does not grow with level, as specified.** `formulas.durabilityPerLevel` is back to 0. To make up for it, `combat.enemyLevelFactor` drops from 0.03 to 0.015: enemy damage grows ×1.15 by L10, where §14.2's formula had ×1.8. The other pass-1 knobs and the pass-2 boss stats stay.
- **Encounters after this** (every pool, 40 fights a template; win / HP lost / injury rolls):
  - L1 Warband: 100% / 30% / 0.1.
  - L4 Warband 100% / 28% / 0.9; Elite patrol 97% / 35% / 2.8.
  - L7 Warband 100% / 23% / 1.4; Elite patrol 97% / 33% / 5.4.
  - L10 Warband 100% / 26% / 3.3; Stalkers 93% / 42% / 5.7; Elite patrol 88% / 37% / 7.9.
  - Injury rolls still climb with level, now from Durability alone, as Josh chose to keep it.
- **Bosses after this** (60 fights, baseline party):
  - Arc: Siege Beast 100%, Cursed King 77%, Unknown Mother 75%, End Ruler 48%.
  - Hunts: Scylla 77%, Fusion 77%, Dark General 58%, Vampire Queen 58%, Orochi 57%; the early Hunts 97–100%.
- **The Overlord** (`overlord.json` → `overlord_ascendant.json` → `overlord_final.json`, L9–10, the Pit), the optional superboss and the fourteenth scripted boss. Three forms, 1×1 → 2×2 → 3×3, each `rise` at 30%.
  - The dispel now runs before a `rise`, so every form change strips the party's buffs (§14.6).
  - Form 1 is a swordsman with a dark bolt and a row of fire. Form 2 claws (Bleed), with alternating telegraphed hellfire bands and brimstone bursts. Form 3 crushes, rains fire on four random cells, and charges a telegraphed Doom Pulse (`all`, Sanity 6) every fourth turn, every third in Despair.
  - Readiness damage half-works on him, like any boss.
  - Simulator at L9: the baseline party wins 31%; a Ravager, Knight, Conjurer and Soothsayer party wins 95%.
- **Milestone 3 is complete:** 12 pool rosters, hazards, variants, and all 14 scripted bosses from §14.6's table.

## 2026-11-01 (implementation, Milestone 3w: tuning pass 2, the bosses) — implementer
- **Targets taken:** mandatory-arc bosses about 60–85% for the baseline party at their level (do-or-die, but a well-built party should usually live); Hunt bosses about 50–70% (optional, and real parties with advanced Jobs and better gear do better); the final boss below half for the baseline, well above for a stronger party.
- **Boss stats changed** (hp and atk are multipliers on the level block, replacing the boss role's 15 and 1.6):
  - Vampire Queen: Speed 15 → 13, hp 6, atk 1.2; Beguile's Charm 60% → 40%.
  - Dark General: hp 8 → 5, atk 1.3.
  - Cursed King: Form 1 hp 4 → 3, atk 1.2; Second Form hp 7 → 5, atk 1.3.
  - Divine Beast Fusion: hp 10 → 7, atk 1.2.
  - End Ruler: hp 12 → 6, atk 1.2.
  - Its champions, the Outer Dark's Unknown Satan and Unknown Princess, take hp 2.0 and atk 1.0 of their own, everywhere they appear, since they were the main thing killing the party. They keep the strongest kits and the Sanity touch.
- **After** (60 fights at each boss's first level, baseline party; win / HP lost / injury rolls):
  - Arc bosses: Siege Beast 100% / 35% / 1.5; Cursed King 83% / 62% / 13.5; Unknown Mother 77% / 44% / 15.6; End Ruler 45% / 80% / 15.8. A Ravager, Knight, Conjurer and Soothsayer party beats the End Ruler 88% of the time.
  - Hunts: Goblin Lord 100%, Tree King 100%, Stone Colossus 100%, Village Evil God 97%, Scylla 67%, Fusion 67%, Vampire Queen 52%, Orochi 50%, Dark General 47%.
- **Left for play:** boss fights still cost the party 10–20 injury rolls, far above encounters. Long fights against fast bosses wear Durability down; the early Hunts are easy at their first level. The bot party also plays the Queen badly (the Knight answers every telegraph with En Garde), so part of her number is the bots, not her.

## 2026-11-01 (implementation, Milestone 3v: tuning pass 1, the enemy curve) — implementer
- **Why:** with every pool and boss in, the baseline party (Soldier, Knight, Vagabond, Soothsayer at level 3L) fell off with level. Averaged over every pool at each level (40 fights a template): Warbands went from 100% and 35% HP lost at L1 to 38% and 84% at L10; Elite patrols from 96% (L2) to 8%; injury rolls from 0.2 to 10–15 a fight. Enemy damage grew about 8× from L1 to L10 while Scion HP grew about 4× and Durability barely at all.
- **Knobs turned (`tuning.ts`):**
  - `combat.enemyLevelFactor` 2/25 → 0.03 (enemy damage × 1.3 at L10 instead of × 1.8).
  - `formulas.durabilityPerLevel` 0 → 2 (Q87, recommended to Josh on a decision card; this is the default until he answers).
  - Role atk about −10% (fodder 0.7, swarm 0.55, bruiser 1.1, caster 1.15, support 0.55, lurker 1.15, artillery 1.0, horror 0.7).
  - Elite 2.5 HP / 1.4 atk → 2.2 / 1.2.
  - The formulas themselves and the boss role are unchanged.
- **After** (win / HP lost / injury rolls):

  | | Warband | Coven | Stalkers | Behemoth | Elite patrol |
  |---|---|---|---|---|---|
  | L1 | 100% / 31% / 0.1 | 100% / 34% / 1.8 | | | |
  | L4 | 100% / 29% / 0.3 | 100% / 31% / 0.7 | 99% / 30% / 1.9 | 99% / 36% / 0.6 | 98% / 34% / 1.2 |
  | L7 | 100% / 25% / 0.4 | 100% / 29% / 0.5 | 97% / 29% / 2.0 | 94% / 38% / 1.8 | 93% / 39% / 5.4 |
  | L10 | 98% / 31% / 1.2 | 90% / 34% / 1.5 | 83% / 48% / 2.8 | 85% / 51% / 3.0 | 73% / 48% / 5.4 |

  The curve is flat now. Normal fights cost 25–35% HP, above §14.2's 10–20%, and Elite patrols still roll several injuries; both are left for play, since bot parties play worse than people.
- **Bosses after this pass** (60 fights at each boss's first level): Goblin Lord, Tree King, Siege Beast and Stone Colossus 100%; Village Evil God 97%; Unknown Mother 77%; Scylla 67%; Orochi 50%. Still near-unwinnable: Dark General and Cursed King 22%, Vampire Queen 17%, Divine Beast Fusion 3%, End Ruler 0%. Pass 2 takes those on one by one.

## 2026-11-01 (implementation, Milestone 3u: the End Ruler, Year 20) — implementer
- **The End Ruler** (`content/bosses/end_ruler.json`, L10, Outer Dark, tagged `arc`), the final boss. **Reading taken: 2×8 (E2–E3), like the Mother**, so its Unknown Satan and Princess have the front column to fight from.
- **The Throne:** it starts Guarded (nothing can target or reach it) and only Decrees (Mark, Sanity 4, a chance of Fear) or waits. **Reading taken:** it stands when both its champions have fallen (`adds==0`), not at an HP mark, since it cannot be hurt while it sits.
- **The Ruler:** Speed 12; a dread pulse to `all` (Readiness 40, Sanity 4), a `band:3` of dark ruin, a `column:B` strike, and a reaching hand on the Marked. **The Pact** at 25%: `burst:5x5` from the Aspects every other turn.
- **Left for later:** "every Divine Beast or Idol Relic in the party removes one of its immunities" waits for those Relics (loot, Milestone 6); its immunity list is written in the order they would come off. The Dark Bargains resolving at *The Pact* belong to the campaign layer.
- **Simulator:** L10 baseline party 0%: the Satan and Princess (L10 elites) end it in about four turns. This and the other late fights are the next step, the tuning pass.

## 2026-11-01 (implementation, Milestone 3t: the Unknown Mother, Year 15) — implementer
- **The Unknown Mother** (`content/bosses/unknown_mother.json`, L8, Outer Dark, tagged `arc`). **Reading taken: she is 2×8 (E2–E3), not 3×8.** The spec has her brood three Seeds at E1, and a 3×8 body leaves no cell for them; so the front column is her brood's. The Unknown Core is a Part on her front middle cells (Fire ×1.5 and Holy); breaking it stops Brood and Lullaby, and it **regrows once** at half HP (the `regrow` phase). Two Unknown Colonies open the fight; three more wake at a fifth.
- **New enemy abilities:** `call` (Brood: calls adds onto its grid like a phase does; bots only use it when there is room) and `sanityResists` (Lullaby: each Scion resists its statuses on d100 under their Sanity %, so a calm Scion stays awake and a frayed one sleeps). Consume is `devour` with `all`: every Seed, 10% each. Rupture is `checker:a` then `checker:b` on her consecutive turns.
- **Fix: on-hit statuses lasted the whole battle.** Weapon crit statuses (a mace's Stun), `onHit.*` mods, Envenom and the Marsh Thing's poison passed 0 ticks, which means "the whole battle"; a single Stun froze a boss for good. They now take the status's own default (Stun 100 ticks, Poison 300). Boss win rates barely moved (re-run below), so it was not what made the late fights hard.
- **Simulator** (baseline party, after the fix): Unknown Mother L8 47%. Others: Goblin Lord L2 94%, Siege Beast L3 100%, Vampire Queen L4 10%, Tree King L4 83%, Scylla L5 42%, Stone Colossus L6 62%, Cursed King L6 0%, Village Evil God L6 40%, Dark General L7 7%, Orochi L7 5%, Divine Beast Fusion L10 0%.

## 2026-11-01 (implementation, Milestone 3s: the Cursed King, Year 10) — implementer
- **The Cursed King** (`content/bosses/cursed_king.json`, L6, Barrows, tagged `arc`): Form 1 is a 1×1 duelist at E2 with two Fallen Kingdom Knights. Decree Marks the strongest Scion (the Knights and Hollow Soldiers already hunt a Marked Scion); **Royal Parry** puts on a new status, `parry`, that answers the next melee blow with a counter and then ends; Kingsblade reaches two columns.
- **His Second Form** (`cursed_king_risen.json`, 3×3, `addOnly`): a new phase field, **`rise`**, takes the first form off the field (no death line) and brings the named boss on at full HP where it fits, middle rows first. The Crown is a Part on the top middle cell: Holy −100 (twice the damage), and breaking it puts out Crown Fire (`band:4`, dark, telegraphed) and takes 15% off his damage. He calls two Hollow Soldiers at 75% and two more at 50%.
- **Abdication**: a new phase field, **`kneel`**, ends the fight as won with the boss alive and flagged `knelt`. The crown's Dark Bargain (§14.7a) comes with the campaign layer and reads that flag.
- **Reading taken:** Form 1 rises at 40% of its own HP, not at 0, so the duel is the shorter half.
- **Simulator** (baseline party): L6 wins 0%. The two elite Knights alone take the party down before the first form breaks (with one Knight: 10%, and the Second Form and its Court work as written). Like the other late fights this waits for the tuning pass; the spec's two Knights stay.

## 2026-11-01 (implementation, Milestone 3r: the Siege Beast, Year 5) — implementer
- **The Siege Beast** (`content/bosses/siege_beast.json`, L3, 3×4 across all three enemy columns, filed under the Pit, tagged `arc`): the first boss of the mandatory arc (§14.7). Gore (`single`, reach), Trample (`band:3`, telegraphed, may Knock Down), Howl (`all`, Sanity 6, telegraphed), and **Devour**, a new enemy ability that eats a living ally among listed ids and heals a % of max HP for each (`devour: {of, healPct, all?}`; the Unknown Mother's Consume will use `all`). Weakness Holy (−50) and Head ×1.5.
- **Reading taken: "Demon Recruits in two Reinforcement waves"** is two Recruits at the start and three more at each of two phases (two thirds and one third HP); the last wave also speeds it up and lets it devour at any HP. The Recruits are the Pit's own (`pit_demon_recruit`), at the boss's level.
- **How the campaign finds the arc bosses:** for now by the `arc` tag; the Year, the stakes (Devastation on a loss; the Bastion and a Relic on a win) and the gate background come with the campaign layer (Milestone 4) and the screens.
- **Simulator** (baseline party, 200 fights): L3 wins 100%, 45% HP lost, 0.48 Scion deaths per fight; the Goblin Lord at L2 is 95% and 0.36. A first wall that is won but costs a Scion half the time; tune in play.

## 2026-11-01 (implementation, Milestone 3q: the Outer Dark) — implementer
- **The Outer Dark roster** (`content/enemies/outer_dark/`, ids `void_*`, 25 enemies, L6–10): the Unknown kin, the Void Demon and Rift Varga, the Shoggoth, the Mi-Go, the Lloigor, the Meteoros and the watchers. Every Outer Dark enemy takes −50% from Holy and resists the four base elements by 25 and Dark by 50; most touch Sanity. Enemies tagged `unknown` are immune to Charm and Sleep (nothing there thinks like a mind).
- **Reading taken: the Unknown Grappler's drag** pulls a Scion to the party's Front, like a Kelpie's; dragging across into the enemy grid is not modeled.
- **Left out for now:** the Void Egg (hatch on hit), the Godblight Parasite, the Sphere-Neck Titan and the Amorphous and Sludge Horrors; the Nightmare is already the Beast Lands'. No boss in this PR: the Unknown Mother (Year 15) and the End Ruler (Year 20) come with the mandatory arc.
- **Simulator** (soldier/knight/vagabond/soothsayer, 200 battles): L6 warband 74%, battery 100%, behemoth 48%, elite patrol 11%; L10 warband 39%, behemoth 24%, elite patrol 1%. Like the other late pools this is too hard for the baseline party; the tuning pass after the mandatory-arc bosses takes it on.

## 2026-11-01 (implementation, Milestone 3p: the Dragon Reaches and Yamata no Orochi) — implementer
- **The Dragon Reaches roster** (`content/enemies/dragon_reaches/`, ids `reach_*`, 16 enemies, L5–10, elements by dragon): everything §14.5 lists except the named dragons, which are Hunt quarries (Tiamat, Apep, the God Dragon and the rest come with the Hunt bosses). The Mini Dragon is the artillery (its breath sweeps the Back); "dragon breath" is the drakes' and dragons' own. The Dark Dragon and the Ice Dragon are already the Pit's and the Deep Cold's. §14.5 names no support or horror here, so those slots fill from the stand-in chain (`SPARSE`). Petrify is Stop, as in the Court, at 20–25% for 200 ticks: at 35–40% for 300 the Stalkers won 83% of fights at L5.
- **Yamata no Orochi** (L7–8, 3×8: the whole enemy grid), a Hunt: eight head Parts down the Front (Fire, Water, Wind, Earth, Light, Dark, Ember, Venom), each breathing its element down a row and each immune to its element and ×2 weak to the opposite. **The body starts Guarded** (new status, like Submerged: nothing can target or reach it; boss files can now `start` with statuses) and **The Body Rises** when four heads are down (phases can `clear` statuses): Speed 11 and Eight-Fold Fury on everyone every third turn. **Last Head** at one head: fury every other turn.
- **Reading taken: "when a head dies two others rage (+Speed)"** is one body taking turns for all its heads, so a fallen head makes the body angrier instead: +10% damage per head down (Part `mods`). The Speed comes with the phases.
- **Simulator:** the baseline party beats Orochi 8% at L7 and 5% at L8; Dragon Reaches Coven and Stalkers fights are 40% at L5 and 14% at L8. Late content stays out of reach until the tuning pass.

## 2026-11-01 (implementation, Milestone 3o: the Shrine of Six and Divine Beast Fusion) — implementer
- **The Shrine of Six roster** (`content/enemies/shrine_of_six/`, ids `shrine_*`, 24 enemies, L4–10). One element per shrine: the Element and the Elemental Slime take their shrine's color through the four elemental variants; the spirits (Salamander, Gnome, Sylph) are immune to their element and doubly weak to its opposite; everything else leans to one element. No swarm is named, so Swarms fill from fodder (`SPARSE`). The Undine is the Drowned Marches' already. Left for later: Earth Slug, the elemental men, Charm Nymph, Double Eagle, Giant Insect, the Clay, Ice and Wind Armors (Clay and Ice exist in other pools), Qilin, the Four Symbols, Yinglong and Zhulong.
- **The six Divine Beasts are the colossi** (3×3, each immune to its element and ×2 weak to the opposite; Water and Earth from L4, the rest from L6). They are each shrine's Pilgrimage guardian too (§9.7, Milestone 6). First pass at the full colossus 6× HP they won the Behemoth template 89% of the time at L4; they are 4× HP and 1.2× attack.
- **Divine Beast Fusion** (L10, 3×3 Hunt boss) cycles elements with its phases (phases can now set `affinity`): Fire, then Earth at two thirds, then Dark at a third; immune to its current element, ×2 weak to the opposite. **Reading taken:** §10.10 allows three forms, so it shows three of the six, chosen so the party's answers are Water, Wind and Holy in turn. "The matching shrine's Relic nullifies its current element" waits for Relics (Milestone 6).
- **Simulator: L10 is out of reach for now.** The Fusion wins 99% of the time in four turns: at L10 enemy hits do 120–230 against Scions with about 200 HP. Every pool shows it (Shrine of Six at L10: Warband 25%, Elite patrol 3%). This is Q87 and Milestone 2n's late-level problem, and the tuning pass after the pools is where it gets fixed.

## 2026-11-01 (implementation, Milestone 3n: the Apostate Court) — implementer
- **The Apostate Court roster** (`content/enemies/apostate_court/`, ids `court_*`, 25 enemies, L2–9, mixed elements: each enemy has its own leanings, the pool none). §14.5 names no swarm here, so its Swarm Encounters fill from fodder (`SPARSE`, as in the Deep Cold). The Fallen Kingdom Knight and the Cursed Archer are already Barrows enemies; the Dark Necromancer too. Left for later: Pirate Lackey, Trooper, Power Fighter, the Noble, Fallen Noble and Jade sorcerers, Calamity Priest, Dagger Witch, Claw Assassin, Head Hunter, Blue Elite Soldier, most of the officers, the Vampire, the Pirate Captain and Crime Don, and the Gun-Tank Fortress.
- **Human tactics** (§14.5): captains (the Guard Captain, the Bandit Boss) Mark a Scion for the others (Bandit Thugs gang up on the Marked) and **fall back to E3 when hurt** (new gambit `retreat`: move to the back column of its row and Defend; passes to the next rule if it is already there or cannot move). Formations: the Red Dread Guard's phalanx (Guard on every ally), the Enemy Soldier's pike (`reach`), the Whip Commander driving the levy (Haste). The Political Merchant's bribe costs the strongest Scion a turn (Skip Turn); the Medusa Assassin's petrifying gaze is Stop, until a Petrify status exists; the Fanatic blows itself up when nearly dead.
- **No scripted boss in this PR:** the §14.6 first-pass table has none for the Court; the Cursed King (Year 10) comes with the mandatory arc.
- **Content lint:** every enemy gambit's `do` must be one of its abilities, `wait`, `defend` or `retreat`.
- **Simulator:** 93–100% at L2; at L9 Behemoth 63%, Elite patrol 20%.

## 2026-11-01 (implementation, Milestone 3m: the Faceless City and the Village Evil God) — implementer
- **The Faceless City roster** (`content/enemies/faceless_city/`, ids `city_*`, 25 enemies, L3–9, resisting Dark). "Sanity damage everywhere" (§14.5): every enemy here touches Sanity on its hits (`sanityTouch` at least 1) and most have a Sanity ability. From the long list, the Faceless Young Man, Cult Follower, turned Citizens, Iron Stake Executioner (the Executioner carries the stake), Possessed Priest, the four other crawlers, the Door Bearer (its summoning door needs a summon ability for enemies), most of the horrors and three elites wait for later. The Flesh Mass (2×2) and the Wheeled Flesh Mass (2×3) are the colossi; the Hallway Giant (3×8) waits.
- **The Village Evil God** (L6–7, 3×3 on E1, four Fanatical Villagers): every hit costs a Sanity more for each villager still standing (`sanityPerAdd`, new); its tendrils sweep the Front, its gaze finds the most shaken Scion, and every fourth turn Eyes Open (`all`, 10 Sanity and more, 200 ticks' warning). **Many Eyes** at 60%: two more villagers, the eyes every third turn. **The Feast** at 30%: one villager becomes a Flesh Mass where it stood (phases can now `transform` an add), the eyes every other turn.
- **Reading taken: "a Charmed villager"** is one of the god's own villagers (they are its thralls); a Scion it Charms is not turned.
- **Simulator:** the baseline party beats it 40% at L6 and 26% at L7, with about 40 injury rolls a fight; Sanity is the threat it was meant to be. Faceless City Encounters: 91–100% at L3; at L9 the elite patrol 30%.

## 2026-11-01 (implementation, Milestone 3l: the Forge Ruins and the Stone Colossus) — implementer
- **The Forge Ruins roster** (`content/enemies/forge_ruins/`, ids `forge_*`, 25 enemies, L3–9, resisting Earth, weak to Water, rust, and Wind). Since Lightning is Wind (Q86), the pool's "Earth, Lightning" attacks are Earth and Wind and its old Wind resistance is dropped (`pools.json` had it both resisting and weak to Wind). Constructs are immune to poison, sleep, fear, charm and bleed. Holy Armor waits for later (budget). The Guardian (2×3), the Gear Giant (3×3, a flywheel Part) and the Death Machine (3×3, L7–9) are the colossi.
- **New enemy ability fields:** `tpSteal` (the Gremlin takes 20 TP from whoever it hits), `selfDestruct` (the Bomb is destroyed by its own telegraphed 3×3 burst, so killing it first stops the burst), `flee` (the Gem Thief leaves the field alive on her fourth turn), `constructHpPct` (the Repair Construct mends machines).
- **Reading taken: the Gem Thief "steals an item"** waits for the Expedition's Satchel (Milestone 6), as the Barrows' Grave Robber does; for now she hits and runs, and an Encounter she flees is still won.
- **The Stone Colossus** (L5–6, 3×4 on E1), the interrupt boss: two fist Parts (each powers one `band:4` slam; they alternate) and a core Part between them that powers Earthquake (`all`, 300 ticks' warning, every fourth turn while both fists live). **A destroyed Part now cancels a charge it powered**, so breaking the core mid-charge stops the quake. **One Knee** when a fist breaks: Speed 5 and a Head weak point (aimed blows ×1.5; phases can now set `weak`). **Crumbling** at a quarter: Speed 8. New condition `lost.<ability>` (what its destroyed Parts took). It speaks only in stage directions.
- **First-pass numbers:** at slam power 1.1 the party lost 92% of the time in ten turns (half the grid struck every turn); the slams are 0.7 and Earthquake 1.2.
- **Simulator:** the baseline party beats the Stone Colossus 74% at L5 and 62% at L6. The bots never aim at the core during the charge (their gambits have no rule for it); players will. Forge Ruins Encounters: 72–100% at L3; at L9 Coven 65%, Behemoth 55%, Elite patrol 51%.

## 2026-11-01 (implementation, Milestone 3k: the Pit and the Dark General) — implementer
- **The Pit roster** (`content/enemies/pit/`, ids `pit_*`, 25 enemies, L4–10, resisting Fire and Dark, weak to Holy and Water). Trimmed to the budget from §14.5's long list: Imp Child, Fire Slime, Horned Demon, Giant Red Demon, Flame Gator, Melt Boar, Fat Evil, Old Demon Mage, the elemental demons, the Curse Priest (a Barrows enemy already), Incubus, Hellfire Brazier, Eye-Hand Demon, Armored Cursed Demon, Flame Beastman and the Demon Prince wait for later. The Demon Recruit is in (the Siege Beast's waves, Year 5). The Walking Brazier's "fire ground on a band" is a telegraphed Burn across three rows until ground effects exist. The colossi: Dark Beast (2×2), Great Demon (2×3, its horns a Part), Dark Dragon (3×3, L8–10).
- **The Dark General** (L7–8, on E2 with an Elite Demon before him on E1 and a Demon Gunner behind on E3, all in one row): he Marks the strongest Scion and duels the Marked two columns deep; the Elite takes Guard and Provoke every other turn, so the party's blows go to it; the Gunner lobs and sweeps the Middle; his banner raises their Might. **Infernal Order** at half: Speed 14 and, while either of them stands, his allies are **Quickened** (new status: an action costs half its CT, so they act twice as often, §14.6's "adds act twice") and he volleys hellfire on the densest cluster.
- **Reading taken: "Marks the Leader"** is the strongest Scion (`highest_might`) until an Expedition has a Leader the battle knows of (Milestone 6); then the target becomes the Leader.
- **Simulator: the hardest fight so far.** The baseline party wins about 8% at L7 and 3–5% at L8–9, losing in about 12 turns, mostly to the Elite and the Gunner, which the party's melee cannot reach past the Elite's Provoke. The Elite Demon's execution blade came down from 1.5 to 1.2 after the first run. Pit Encounters at L4: Warband 60%, Stalkers 73%; at L10 Warband 40%, Coven 30%, Behemoth 22%. This is Milestone 2n's late-level shortfall in the party's damage again; the tuning pass takes it on once the pools are in.

## 2026-11-01 (implementation, Milestone 3j: the Deep Cold) — implementer
- **The Deep Cold roster** (`content/enemies/deep_cold/`, ids `cold_*`, 17 enemies, L3–8, resisting Water and weak to Fire): everything §14.5 lists. Ice is Water (§7.4 has six elements), so every Deep Cold enemy is immune to Frozen and many of their blows Freeze. The Ice Lizard is the artillery (its spit is a `lob`); the Wendigo is the lurker (it hunts a shaken Scion first, then the weakest); the wind-walkers of Ithaqua are the horror (Wind-Walker). The Woolly Mammoth (2×2, tusks a Part) and the Ice Dragon (3×3, L6–8) are the colossi.
- **Reading taken: the Deep Cold is sparse.** §14.5 names no swarm and no support there, so a Swarm or a support slot in its Encounters fills from the stand-in chain (fodder; casters), and the content lint allows exactly those two roles for this pool (`SPARSE` in `tools/content.test.ts`). I did not invent creatures to fill them.
- **No scripted boss yet:** the §14.6 first-pass table has none for the Deep Cold. The Ice Dragon, the Ice Queen, Ithaqua and the Glacial Beast come with the Hunt bosses (two phases each, §14.9) after the scripted ones.
- **Part ids are unique across all content**, so the Woolly Mammoth's tusks are `frost_tusks`.
- **Simulator:** Deep Cold Encounters are 88–100% at L3; at L8 they are the hardest yet: Behemoth 13% (the Ice Dragon), Elite patrol 45%, Stalkers 51%.

## 2026-11-01 (implementation, Milestone 3i: the Drowned Marches and Scylla) — implementer
- **The Drowned Marches roster** (`content/enemies/drowned_marches/`, ids `marsh_*`, 25 enemies, L2–7, resisting Water and weak to Wind, which holds Lightning since Q86). Trimmed to the budget: Water Lizard, Earth Frog, Bunyip and the Abyss Kragen (3×8) wait for later. The Octopus and the Giant Squid (2×2) carry `reach`, two columns deep. The Kraken (3×4, its tentacles a Part that powers the coils) and the Hydra (2×3, a water head and a venom head as Parts) are the colossi.
- **Pulling Scions forward:** enemy abilities can `pull` (1–2 columns toward the Front, the Grapple Line rule turned around). The Kelpie drags a Back Scion to the Front; the Giant Frog's tongue pulls one column.
- **Submerged** (new status, 200 ticks, not dispellable): nothing can pick a submerged combatant, and areas, lines and the Front-of-each-row pass over it. It still acts. A Hidden one could still be caught by an area; a Submerged one cannot.
- **Scylla** (L4–5, 2×3 on E1, two Kelpies beside her, also on E1 so the Front can reach them): she lashes two hits, drags a Back Scion forward every third turn, and wards herself with a Shield (5% of her HP) only while a Kelpie lives (§14.6's "the Kelpies feed her shield"). **The Deep**, at half: she dives at once and every fourth turn, Speed 14, another Kelpie comes, and while under she sends the undertow up through the Back, Middle and Front columns in turn.
- **First-pass numbers:** with her Kelpies placed behind her on E3 and at full lurker damage the party lost 86% of the time in about 11 turns, nearly all of it to Kelpie bites; Kelpies now bite at 0.9 and drag at 0.6, and Scylla has 8× HP.
- **Simulator:** the baseline party beats Scylla about half the time at L4–6 (52/45/45%, 17 turns). Drowned Marches Encounters: 98–100% at L2; at L7 the elite patrol (37%) bites.

## 2026-11-01 (implementation, Milestone 3h: the Hollow Wood and the Ancient Tree King) — implementer
- **The Hollow Wood roster** (`content/enemies/hollow_wood/`, 25 enemies, L1–7, resisting Earth and Water, weak to Fire) from §14.5's list, trimmed to the 25 budget: Mushroom Baby, Paper Swarm, Dragonfly, Giant Weta, Nymph, Pitcher Plant, Devil Flower, Devil Pine and Emperor Cicada are left for later variety. The Tree King is a boss only, not a drawn colossus; the Sunflower Giant (its flower head a Part that powers the solar beam) and Tsuchigumo are the colossi.
- **The Ancient Tree King** (L2–3, 3×4 on E1–E3, Fire ×2): roots the Front every third turn and brings the canopy down on three rows with 200 ticks' warning (§14.6's "telegraph 2"). **Seedfall** at two thirds (Sprouts, sap drinking) and **Old Growth** at a third (Speed 9, limbs regrow, Regen, more Sprouts, the canopy every other turn).
- **Reading taken: "a destroyed limb halves its damage"** is a quarter per limb, so both limbs down halves it (each limb at −50% would leave nothing at two). Parts can now carry `mods` the body takes while the Part is destroyed (`damagePct`, a new mod on every blow), given back when it regrows.
- **Sprouts are their own add** (`hollow_sprout`, `addOnly`, 0.4× HP, no healing): with the pool's Sprout Sprites as adds the party spent half its actions on seven healers whose HP outweighed the King's, and fights ran 40–80 turns.
- **Boss HP:** a boss file's `stats.hp` replaces the role's 15× (as every enemy's `stats` do). The Goblin Lord has 6×, the Tree King 8×, the Vampire Queen the full 15×; that is where the coming tuning pass starts.
- **Content lint:** every gambit condition and target in enemy and boss files must be one the engine knows (unknown ones were silently false or fell back to the column rule). New condition `foe.<status>` / `ally.<status>`, new target `rooted`. `npm run sim -- --boss <id> --log` prints one boss fight.
- **Simulator:** the baseline party beats the Tree King 98% at L2, 95% at L3, 83% at L4 (about 29 turns). Hollow Wood Encounters: 100% at L1; at L7 the stalkers (69%) and elite patrol (29%) bite.

## 2026-11-01 (implementation, Milestone 3g: the Beast Lands and the Goblin Lord) — implementer
- **The Beast Lands roster** (`content/enemies/beast_lands/`, 23 enemies, L1–6): goblins, giant rats, wild boars and bugbears as fodder; bats and killer bees as flying swarms; orcs, ogres and trolls as bruisers; evil and crow shamans as casters; goblin shamans and the fox white mage as supports; the weasel ninja, the redcap and the werewolf as lurkers; the beehive (a spawner) and the charging rhino as artillery; the nightmare as the horror; the orc king and the tiger swordsman as elites; the mammoth (2×2, its tusks a Part that disables Tusk Sweep) and the behemoth (3×3) as colossi. Every template fills at L1–6 and a third of the roster threatens the back line (the content test now lints the Beast Lands too).
- **The Goblin Lord** (`content/bosses/goblin_lord.json`, L1–2), the first boss most Houses meet: he stands on E3 behind four goblins on E1, piles on the Front every third turn and lobs crossbow bolts otherwise; **Cornered** (Speed 16, war drum, a crown chop) once his goblins are down to one *or* he is at half health; **Flight** at 30% unless rooted. Reading taken: a cowardly lord should be beatable by a fresh party and should teach that roots stop a flight.
- **Boss conditions now take `||`** (looser than `&&`), and a boss file may set its starting column (`at`: E1–E3).
- **Simulator:** the baseline party beats the Goblin Lord about 95–97% at L1–3 (17 turns, ~60% HP lost). Beast Lands Encounters are easier than the Barrows: 95–100% at L1–3; at L6 the warband (74%) and the elite patrol (48%) bite. Not tuned yet.

## 2026-11-01 (implementation, Milestone 3f: hazards) — implementer
- **The battle hazards of §14.8 are content** (`content/hazards.json`): Explosive Barrel, Poison Gas Crate, Alarm Bell and Rotating Saw stand on the enemy grid as combatants that take no turns, take no statuses and do not hold the field; Rockfall and Bear Trap lie on the party's grid (`Battle.field`). The Mimic, Iron Maiden and Cage, Hidden Trapdoor and cursed objects belong to Cache and event nodes (Milestone 6); the Demon Wall to boss arenas; Binding Chains to a lurker's ability.
- **Odds:** a drawn Encounter carries a hazard at its pool's `hazardPct` (3a), one at most, chosen by weight among those not yet met this expedition (`hazards` in the encounter spec; the expedition passes what it has seen, Milestone 6).
- **Readings taken:** the barrel's 3×3 is centred on it and catches its own side too (and the party's Front beside it on E1), so shooting it is a real choice. The crate vents a poison cloud on the Front of its row's column every 200 ticks. The bell rings once, when struck or after 300 ticks, calls two of the pool's fodder at E3 (Reinforcements, §14.4) and falls silent; bots leave it alone (`bait`). The saw bites the Arms of whoever stands at the Front of its row every 100 ticks, and blocks that row's melee like any front-most enemy. The rockfall is announced on the band where most Scions stand and falls 300 ticks later (§14.8's "3-turn timer"). The trap springs when a Scion who moved onto it acts. Hazards' blows always land (`tuning.encounters.hazards.accuracy`).
- **Hidden information:** a Bear Trap's cell is `hidden`. The battle view (Milestone 8) must never send a hidden field hazard's place to the players; it is added to the hidden-info test's forbidden list then.

## 2026-11-01 (implementation, Milestone 3e: variants) — implementer
- **Variants are content** (`content/variants.json`, §14.10): the four elemental ones (Ashen, Drowned, Storm, Stone), Hollow and Unknown-touched. Each adds its leanings to the enemy's (clamped to ±100), its tags and immunities, Sanity touch, an element for damaging abilities that have none, and levels; the name takes the prefix and the combatant carries the variant id for its tint (Milestone 8).
- **Readings taken:** elemental variants follow the opposed pairs (§7.4): Ashen resists Fire and fears Water, Drowned the reverse, Storm resists Wind and fears Earth, Stone the reverse. An enemy names the elemental variants that suit it (`variants` in its file). **Hollow fits any living fodder or bruiser** (not the undead or constructs) and adds Dark +50, Holy −50, Sanity touch 2 and poison and fear immunity. **Unknown-touched** fits anyone but bosses and adds, from Year 10: +1 level, +25 to every leaning but Holy, which takes −25 ("void resist").
- **Odds, first pass** (`tuning.encounters.variants`): each enemy in a drawn Encounter is Unknown-touched 30% of the time from Year 10, otherwise one of its other variants 20% of the time. Encounters take the campaign Year for this.

## 2026-11-01 (implementation, Milestone 3d: scripted bosses) — implementer
- **A boss is content** (`content/bosses/<id>.json`, `schemas/bosses.schema.json`): an enemy plus opening `adds`, up to three `phases` (two to three in all with the opening, §10.10), `say` lines (`open`, `death`, one per phase) and a bestiary `pattern`. A phase is entered once, in order, the moment its `at` condition holds (checked after every action and clock step): it swaps the gambit list, may set Speed, strip the party's buffs (`dispel`), regrow destroyed Parts, put statuses on the boss, call adds onto E1–E3, or make it flee (the fight is won; the boss is not killed and says no death line). Several phases passed at once are entered in order. Phase conditions are the gambit conditions, now joinable with `&&`, negated with `!`, and able to test the boss's own statuses (`hp<=0.3 && !self.rooted`). The boss fight deploys everyone at CT 30 (§14.6).
- **Reading taken: a phase's abilities are the ones its gambits name.** §14.6 gives each phase "its own ability set, gambit list"; the boss file lists every ability once and each phase's gambits choose among them, so nothing is duplicated.
- **Adds**: enemies a boss brings carry the `add` tag (Banish takes them, §12.15) and may be `addOnly` (never drawn for an Encounter, not counted in the pool's roster budget). They are not immune to anything (§10.10).
- **The first scripted boss is the Vampire Queen** (Barrows, L4–5) with two Brides: Charms the highest-Might Scion, heals on every bite, turns to mist only while a Bride stands, a telegraphed waltz every third turn; The Thirst at 60% (Speed 16, dispels the party's buffs, blood rain on the densest cluster); The Last Dance at 25% (three bites a turn). New gambit target `highest_might`.
- **Simulator** (`npm run sim -- --boss vampire_queen`): the baseline real party wins **about 10%** at L4–6 (26 turns, 91% HP lost). The Queen's 15× HP (the §14.2 boss multiplier) outlasts the party's damage, about 9 HP per Scion action: the same shortfall Milestone 2n found. Not tuned yet; the role and boss multipliers get one pass once every pool and the scripted bosses exist, and Josh wants to see fights before numbers are fixed.

## 2026-11-01 (implementation, Milestone 3c: Parts) — implementer
- **Parts are combatants of their own** (`combat/enemyparts.ts`): each sits on its rectangle of the body's cells (relative to its top-left), with its own HP (a share of the body's max), the body's defenses, Evasion and leanings plus its own `affinity`, `immune` and `weak`. On a Part's cell a single strike or an area hits the Part; the body is struck through its other cells. In melee a body and its Parts in the same front column are one front: either can be struck. Parts take no turns, die with the body, and do not hold the field once the body falls.
- **Reading taken: a blow on a Part also hurts the body**, at 50% (`tuning.enemies.parts.bodySharePct`), so breaking a Part is never wasted time; §14.1 gives each Part its own HP but is silent on whether that damage carries. Destroying a Part loses the body the abilities in its `disables` and staggers it (Readiness −50, §14.1). An enemy with Parts does not move (they would come apart).
- Gambits gain the `part` target (the most hurt Part) and the `parts<N` condition (the body's living Parts). The content test checks each Part sits on its enemy's cells, is a rectangle, and disables abilities the enemy has.
- **The Barrows' Dragon Zombie** has the first Part: its Rotting Skull (20% HP, Holy −100) powers Rot Breath.

## 2026-11-01 (implementation, Milestone 3b: the Barrows roster and role behaviors) — implementer
- **The Barrows is the first full pool**: 25 enemies (L2–8) covering every role at every level, 11 of them back-line threats (lurkers, artillery, horrors, flyers and the reach-armed Dead Soldier). The content lint (every template fillable at every level from the pool's own roster; 15–25 enemies; a third back-line) now runs for it. Of §14.5's list, the Mini-Mummy, Gravekeeper, Lingering Thought, Weeping Madonna and Royal Tomb Guardian were left out to keep within the 25 budget (they make good variants or event enemies later); Gashadokuro and the Lich-as-boss wait for the boss step.
- **Sprites are not referenced yet.** The pack file names are on Josh's PC; each enemy's `sprite` is filled in with the sprite manifest (Milestone 8).
- **Lurker leap, reading taken:** §14.3's lurker "jumps onto an empty player cell next to the Back". The grids stay separate (one side per grid keeps every targeting rule simple), so a leap is an ability flag: it reaches any standing Scion, then the lurker is **Exposed** until its next turn, and every Scion's melee reaches it from any column ("it can be surrounded there"). The `empty_cell` gambit target aims at the Back. If Josh wants lurkers to stand on the party's grid for real, that is a larger change to the grid model.
- **Swarm overrun** is a content ability on each swarm (`band:3`, every other turn) behind a new gambit condition, `swarm>=5` (living swarm on its side, itself included).
- **Raise** (the Dark Necromancer): a support ability that lifts the first fallen fodder or swarm ally whose cell is free at 50% HP, its statuses cleared; gambit condition `fallen>=1`. It charges and telegraphs, so it can be interrupted.
- New gambit targets: `lowest_durability` (bruisers, §14.3), `densest_row` and `densest_cluster` for single-target abilities (area abilities already aim at the densest cell), `empty_cell`.
- **Simulator, Barrows, baseline real party** (100 battles, win % / HP lost): L2 every template 98–100% and 14–48%; L5 Warband 93%/44%, Behemoth 79%/60%, Elite patrol 78%/59%; L8 Warband 71%/59%, Battery 100%/26%, Behemoth 13%/93%, Elite patrol 22%/89%. Elites and colossi are far too strong for the party at L8 (they take the role multiplier on top of an L8 block the party's gear does not keep pace with). Not tuned yet: the bosses and the other pools come first, then one tuning pass over the role multipliers.

## 2026-11-01 (implementation, Milestone 3a: pools, group templates and the encounter builder) — implementer
- **Pools and templates are content**: `content/pools.json` (the 12 regions of §14.5: levels, card types, element leanings, hazard odds) and `content/templates.json` (§14.4's eight templates with their 4- and 8-party role counts, weights and level gates). Lightning leanings are written as Wind (Q86). Hazard odds per pool are first pass: 30% in the Forge Ruins, Faceless City and Apostate Court, 10% in the wilds (Beast Lands, Hollow Wood, Deep Cold, Dragon Reaches), 20% elsewhere.
- **Enemy files are listed by a generated index** (`content/enemies/index.gen.ts`, `npm run gen:content`) so a pool's 15–25 files need no hand-written imports; the content test fails while the index is stale.
- **The encounter builder** (`combat/encounter.ts`) draws a template by weight among those allowed at the level, draws ranged counts (a Swarm's 4–6), fills each role from the pool's entries whose `levels` span L (different entries before repeats), and places the group: fodder, bruisers, swarms and elites on E1, lurkers E2 then E1, horrors E2, casters, supports and artillery E3, each on the free cells nearest the middle rows, big enemies first. Where §14.4 is silent: **horrors stand on E2** (they seek the Back's Sanity from the middle), and **elites on E1**.
- **Reading taken while pools are thin:** a role the pool has nothing for at the level is filled from the next role in `tuning.encounters.stand` (support → caster → fodder, horror → caster → lurker, and so on), then from anything in the pool at the level. The content lint for "every level fillable for every template" (HANDOFF §6) is switched on per pool as each roster is completed.
- **Openings, first pass:** Ambush and Surprise are each rolled at 10% (`tuning.encounters`; events, traits and the Stalkers template's ×2 move them). Ambush puts the party at CT 0 and the enemy at 50, and gives every lurker a full first turn (CT 100); Surprise is the reverse. Ambushed parties deploy at random (§10.12): that belongs to the expedition's deploy step (Milestone 6).
- **The simulator plays every template** (`npm run sim -- --templates [--pool P] [--levels …]`); `--template any` draws by weight and `--openings` rolls Ambush and Surprise.

## 2026-11-01 (implementation, Milestone 2n: real parties and the balance re-run) — implementer
- **The simulator fights with real Scions** (`combat/roster.ts`): rolled recruits promoted into the Job (advanced Jobs through their prerequisites, with the first prerequisite as the secondary set), levelled through the growth accumulator, `tuning.sim.jpPerLevel` (300) JP per level spent on the Job's actives then passives in content order, passives equipped to the budget, and real items from `items.json` at the level's tier (Common, Fine from Scion level 6, Masterwork from 15) and item level L. Each Job has a sim loadout and column (`LOADOUTS`, a first guess). `npm run sim -- --jobs a,b,c,d` fights with one; `npm run sim -- --sweep` puts each Job in place of the baseline member of its column (Soldier, Knight, Vagabond, Soothsayer) at each level. The stand-in party stays the default so earlier numbers compare.
- **Balance re-run** (Barrows warband, 100 battles each, win % / party HP lost):

| Party | L1 (Scion 3) | L3 (9) | L6 (18) | L10 (30) |
|---|---|---|---|---|
| Baseline | 99% / 36% | 98% / 46% | 75% / 63% | 51% / 79% |
| Magus | 100% / 30% | 100% / 32% | 98% / 38% | 82% / 58% |
| Soothsayer | 100% / 42% | 100% / 34% | 99% / 34% | 92% / 48% |
| Pugilist | 95% / 58% | 64% / 75% | 36% / 86% | 15% / 93% |
| Minstrel | 100% / 37% | 99% / 47% | 85% / 62% | 56% / 75% |
| Gambler | 100% / 39% | 100% / 41% | 86% / 56% | 51% / 78% |
| Ravager | 100% / 38% | 100% / 38% | 99% / 38% | 81% / 60% |
| Sword Saint | 99% / 33% | 100% / 28% | 100% / 30% | 99% / 36% |
| Abjurer | 100% / 36% | 100% / 36% | 90% / 42% | 55% / 71% |
| Conjurer | 100% / 24% | 100% / 25% | 100% / 24% | 98% / 33% |
| Tinkerer | 100% / 30% | 99% / 35% | 99% / 41% | 86% / 57% |
| Alterer | 90% / 63% | 98% / 45% | 82% / 57% | 49% / 77% |

- **What it shows** (nothing retuned yet; Milestone 3 rebuilds enemy scaling and rosters):
  1. Real parties fall behind as levels climb (the baseline wins 99% at L1 but 51% at L10, losing four-fifths of its HP), where the stand-in party with placeholder gear did not; the gap is armor and weapon power from items against the enemy blocks, and injury rolls climbing with Durability that does not grow with level (Q87).
  2. A second healer (Soothsayer in the Back) or a Conjurer's summons carry the party at every level: sustain and soaking hits are worth more than damage right now.
  3. The Sword Saint is far ahead (99% at L10, 3 turns a fight): Thousand Cuts' 150% to a 3×3 burst with a greatsword clears a warband. It and the Ravager's two-handed power are the first knobs to look at.
  4. The Pugilist and the Alterer fall off in the Front in light armor; the Pugilist is understated because the bots do not chain combos or play finishers yet, and the Alterer's Form abilities are placeholders.
  5. The Gambler fights from the Back with a crossbow in the sim; in the Front with two knives it lost most fights past L3, which says light-armored dual wielders need protecting.

## 2026-11-01 (implementation, Milestone 2m: dual wield) — implementer
- **Who may dual wield**: the spec says "a Scion whose Job allows dual wield" but the Job table has no such column, so the reading is that any Job may pair two one-hand weapons it is allowed to wield (a Soldier a sword and an axe, a Vagabond two knives; a Magus can hold a knife but not a sword in the off hand). Two-handers still clear the off hand.
- **In battle**: the off hand strikes after every basic Attack (not after abilities), with its own weapon's power, accuracy, crit, reach and on-crit status, at 50% power (80% with Dual Wield Mastery, now live). Properties of every worn item already add up into the Scion's mods, so both weapons' properties apply to both hands. Ambidextrous and Clumsy will be `offHandPct` mods when individual traits arrive (Milestone 5); Twinned still waits.
- **New knob**: `tuning.combat.dualWield` (50 / 80).

## 2026-11-01 (implementation, Milestone 2l: the Alterer's Forms) — implementer
- **Forms are content** (`content/forms.json`, schema `forms.schema.json`): the six drafted Forms with their duration, control, mods while shifted, statuses held for the Form's length, size and HP changes, what Graft lends, and the Revert price. The six Shifts, Revert, Graft and Molt and four passives are in `content/abilities/alterer.json`.
- **Rules as built** (§12.2): a Shift replaces the Alterer's abilities with the Form's (the tools and other Shifts stay available), puts the Form's mods on a status that cannot be Dispelled or cured, and ends on Revert, on its own time (Long Shift +150 ticks), or when another Shift replaces it (paying the old Form's price). Revert restores abilities, size, max HP and Guard; Stable Flesh halves Revert prices (durations and amounts). A feral Form picks one of its abilities at the start of each turn and nothing else may be used, Attack included; Wild Blood's 50% lets the Alterer choose instead. Bots shift when they have no Form and never Revert on their own.
- **Placeholder Form abilities**: the spec gives each Form's effects but not its ability list (only Rift Spawn's Nova, Swarm and Tempest), so each controlled Form has two plain ones (Werewolf Claw and Pounce, Ember Lash and Flare, Marsh Grasp and Mire, Colossus Crush and Quake, Shrike Talons and Dive). Josh said ability lists are to be iterated after the build (batch 9).
- **Readings**: the Werewolf's "attacks cost 70 CT" applies to its Form abilities; the Stone Colossus grows into the cell below, or above if that one is taken (no room: no Shift); "cannot be healed" holds HP where it is; the Shrike's HP ×0.7 lowers max HP and caps current HP, and Revert gives back only the max; Graft lends each Form's single listed passive (Werewolf: the drain; Ember: Burn immunity; Marsh: Poison immunity; Colossus: Readiness immunity; Shrike: Speed +1; Rift: Fear immunity). The Ember Elemental's ally aura, Hybrid and Chimera need a choice of Form passive and wait for a later pass.

## 2026-11-01 (implementation, Milestone 2k: the Tinkerer) — implementer
- **Components** (§12.2): at the start of each Tinkerer turn (Scavenge: 3, Tinker's Eye 4) distinct Components are offered; the action names the one kept (two with Scavenger), and a kept Component can be used that same turn. With none named, the bots' pick applies: the Component that brings the nearest recipe closest to done. The rest of the offer is lost; held Components last the battle.
- **Constructs are summons** (`summons.json`: Turret, Shield Drone) on the same engine and the same binding cap of 2 as the Conjurer's. The Turret stands still and only follows hits: every ally's physical hit on a Marked target draws a 50% shot from it (a follow-up sets off no other, and counters do not trigger it). The Shield Drone acts every 150 CT and tops the weakest ally's Shield up to 15% of their max HP rather than stacking. Field Engineer applies to any construct-tagged summon, the Stone Sentinel included.
- **Readings**: Bolt uses a held Lens automatically to never miss (Precision adds +10% crit to it); Grapple Line pulls one column toward the gap if the cell is free; Overclock gives 30 CT and the existing instant-charge flag; Repair restores 30% Durability on the target's worst location, or 40% HP on a construct; Flashbang's Readiness damage applies without a damage roll. Shrapnel Mine (traps), Jury-Rig (needs consumables) and Pack Rat (Components carried between battles) wait for later passes.

## 2026-11-01 (implementation, Milestone 2j: the Conjurer's summons) — implementer
- **Summons are content** (`content/summons.json`, schema `summons.schema.json`): the eight drafted summons, each with a column, a size, a duration, HP as a % of the Conjurer's max HP, attack as a multiple of the spell power block at the Conjurer's level (scaled by the Conjurer's Acuity), Speed relative to the Conjurer's, and abilities from its own point of view. The twelve Summoning actives and four passives are in `content/abilities/conjurer.json`; Legion is `bindingCap +1`.
- **Rules as built** (§12.2): a summon is a combatant on the party's grid with `owner`, acting on its own CT through the bots' default gambits; it dies at 0 HP (no Down, no injury rolls) and vanishes at battle end; the party is defeated when no Scion stands, whatever summons remain. The binding cap counts calls, not bodies (two Carrion Crows are one binding), and a binding frees when the last body of its call falls.
- **Readings**: a summon appears in its column (Front, Back, or the Conjurer's own for "any") on the free row nearest the Conjurer — the cell picker can come with the battle screen; summoning with no free cell is refused. Carrion Crows start Provoked to draw fire; the Drowned Choir's −10% accuracy is a status on every enemy present when it arrives, ending with it; the Ember Imp's death burst lands on the enemy grid across from it (burst:3x3 centred on the enemy Front in its row), only when it dies to a blow; the Hollow Host arrives with 100 CT so it strikes at once; Sacrifice heals every non-summon ally in the 3×3 around the summon; Banish kills any non-boss summon or `add`-tagged enemy and does nothing else; Familiar's Crow is one body and takes a binding; summons' own abilities cost no MP for now (the shared MP pool matters once a summon has an MP ability).
- **New knob**: `tuning.combat.summons` (cap 2, accuracy 90).

## 2026-11-01 (implementation, Milestone 2i: the Abjurer) — implementer
- **The Abjurer's full drafted set** (§12.14): fifteen actives (the six Brands counted singly) and four passives, plus Warded and Aegis (+25% on Shields cast).
- **Readings**: Barrier and Bulwark add to any Shield already up (Shields stack, §10.8); Dispel removes every buff and Purge the most recent one, songs included; Reflect turns back hostile spells only (heals and support are not reflected, and a reflected spell cannot bounce again); a Brand replaces the weapon's element on every physical hit and a new Brand replaces the old; Null Zone is its own status (no resist roll, unlike Silence) that blocks spells and ends a spell being charged; Silence is 85% before the target's mental resist; Counterspell rolls once per Abjurer beside any target of a hostile spell, and on a success the whole spell is cancelled; Thick Skin is a `start.shell` mod, so any passive can now start a battle with a status. Ward-Sense is a display rule and waits for the battle screen.

## 2026-11-01 (implementation, Milestone 2h: the Ravager and the Sword Saint) — implementer
- **Both advanced melee Jobs have their full drafted sets** (§12.12–12.13): ten actives and four passives each, with JP prices, plus Ironhide, Deathless, Focus and Iaijutsu. Taking the Job already needs its prerequisite JP (Soldier 400; Soldier 400 + Knight 400).
- **Effects as statuses with mods**: Steal Strength (Might ±10% as `mightPct`), Frenzy (attacks −30 CT, accuracy −15, no Defend), Unstoppable (immune to Knockdown, Stun, Fear; +1 step on every injury roll). Any status can now carry mods, and `immune.<status>` mods block a status (Thick Blood is `immune.bleed`).
- **Readings**: Whirl hits the enemy's whole front column ("every enemy in reach"); Reckless Swing's Evasion −20 lasts until the Ravager's next turn; Blood Price costs 15% of max HP and cannot be used at or below that; Hold Together caps all healing (spells, restores, Regen, drains) at 50% of max HP for the rest of the battle; Draw Cut's "+crit" is +50% crit chance on the user's first turn; Executioner always crits a Marked target; Zenith Strike cancels any charge, bosses' included, before its Stun; Mirror Stance counters every melee hit (ranged and spells are not countered) while the Sword Saint has 20 TP, ending at their next turn; Sheathe's "20 CT sooner" is 20 CT off its own 60; Still Water's +20% goes to the next ability that deals damage; Iaijutsu frees the first TP-costing ability used with a sword; Breath of Steel (+100 ticks) applies to every timed buff the Scion casts with MP, the same mod Lasting Wards will use.
- **New knobs** in `tuning.combat.jobs`: Hold Together's cap, Iron Will's 30% threshold, Mirror Stance's 20 TP, One Cut's ×2, Still Water's 20%.

## 2026-11-01 (implementation, Milestone 2g: the Pugilist) — implementer
- **A combo is one action**: a list of moves on one target, each paying its TP (+5 for every earlier use of the same move in the sequence), ended by a finisher or by the list. The whole costs 100 CT +10 per move past the third (§12.2). A lone move is a sequence of one, so a finisher can never open a turn; bots do not use finishers yet.
- **Patterns**: a finisher's pattern must be the tags of the moves just before it (Flurry: jab, jab, jab); Hundred Fists needs five different moves before it. Hook and Palm Strike are tagged jab, Low and High Kick kick, Grapple and Throw grapple, Breath breath (§12.10).
- **Readings**: Grapple Roots the target for 100 ticks (the "cannot counter" part waits); Throw deals its 80% but moving the target waits for forced movement; Hundred Fists' 300% is shared equally among everyone in the burst; Iron Fists sets bare-hand power to level × 2 when that is higher; Counterpunch adds its 25% only bare-handed. Flow (the innate) and Second Breath wait for a later pass.

## 2026-11-01 (implementation, Milestone 2f: the Minstrel) — implementer
- **A song is a status on each hearer** that carries the song's mods, and it ends for everyone when the Minstrel is Silenced, Deaf, Down or dead, or replaces that layer (§12.2). Songs start at 35 CT; Perfect Pitch (the Minstrel's innate) makes it 25. Hearers are every ally (or, for Harmonies and Plague Chant, every enemy) on the field who is not Deaf when it begins.
- **Readings**: Lullaby's Sleep is a 20% chance on each enemy as it begins; Dirge Fears undead as it begins (chance 100 before resist); Ballad of Embers is a Fire edge of 10%; Cleansing Air removes one physical ailment per ally each 100 ticks; Plague Chant re-Poisons enemies each 100 ticks. Carrying Voice, Crescendo, Finale and Encore's fourth layer wait for a later pass.

## 2026-11-01 (implementation, Milestone 2e: the Gambler) — implementer
- **Cast Lots** runs at the start of every Gambler turn that is not lost, per the §12.7 table. The "until next turn" results (6: Evasion, 10: Accuracy) end at the Gambler's next turn; 11 makes the next hit on a foe land; 12 makes the next action a crit. Numbers in `combat.dice`.
- **Double Down** is part of the action (`doubleDown`: 0–3 extra rolls). Each new roll replaces the total unless it is 4 or more lower, which fizzles the ability and spends the turn. House Edge and Risk Taker each add a point to that margin; §12.7 says Risk Taker lowers the threshold by 1, and that is read as "fizzles one point later". Bots never Double Down yet.
- **Marked Card**'s 11 applies to the next ability dice rolled against that target and is then used up. **All In** at 4 or under hits the Gambler instead of the burst. **Last Chip** ("(100 − your HP%) × 3% of max") and **Cheat Death** wait: whose max HP the first means needs a reading in play, and the second needs injury rerolls.

## 2026-11-01 (Q88 answered) — Josh
- **Keep the placeholder names for now** for the negative and cursed item properties (Brittle nerve, Sickly, Unnerving, Exposed: <Element>, Curse of the Withered Mind, of the Unhallowed, of the Open Guard, of the Beacon, of Whispers). Renaming later changes only `name` in `content/properties.json`.

## 2026-11-01 (implementation, Milestone 2d: Job abilities, first five) — implementer
- **Ability sets are content**, one file per Job (`content/abilities/<job>.json`, schema `abilities.schema.json`): Soldier, Knight, Magus, Soothsayer and Vagabond, every drafted active and passive with a JP price. Gambler, Pugilist and Minstrel come with Cast Lots, combos and songs; the advanced Jobs after that.
- **JP earned stay earned**: buying spends from what is left (earned − prices of what was bought in that Job), so buying never re-locks an advanced Job. Buying the last ability masters the Job.
- **Prices** run 50 (the basic opener) to 300–400 (ultimates); passives 100–300. A whole set costs 2,600–3,450 JP (§12.1 says "about 2,500"); first pass, tune in play.
- **A Scion's spell at 1.0×** has the power of the enemy power block at the caster's level ÷ 3 (a level-9 party fights level-3 enemies, §14.2), so spells keep pace like weapons do. `combat.spellLevelDivisor`.
- **Readings where §12 gives no number or the system is not built**: Shield Bash Stuns 35% of the time and War Cry Fears 35% (before resist; "by Might" waits for tuning); Hold the Line uses Protect; Lance's first-target bonus is left out; Backstab doubles only against Marked targets for now; Coup de Grâce always crits and is fatal below 20% HP, bosses excepted; Spirit Lamp restores Sanity, its Fear immunity comes later. Abilities whose system does not exist yet (moves, swaps, stances, Steal, Interpose, the unbuilt passives) are learnable but marked `later` and stay out of battle.

## 2026-11-01 (implementation, Milestone 2c: item properties) — implementer
- **Properties are content** (`content/properties.json`, 100 entries): every §13.4 weapon, armor and accessory property, one per element for edges and wards, one per ailment for Resistant, one per tag for Banes, plus negative and curse properties (§13.4, §13.5). Each names what it rolls on, its value range, a roll weight, an optional minimum tier and exclusive group, and battle `mods` per point of value. Fine items roll 1, Masterwork 2, Relics 2 or 3.
- **Readings taken where §13.4 gives no number**: Hamstringer Slows on 25% of hits; Visored is Head Durability +20%; an edge adds its % of the finished hit (after armor), through the target's affinity; Quickening rolls only on Masterwork or better wherever it can appear and counts once per Scion; rare properties roll less often (Quickening 1, Multi-hit 3, Massive crits and Second Wind 4, the rest 10). "Hungry's loss clause without its gain" is left out: with no gain there is nothing to lose.
- **What works in battle now**: every weapon property but Returning and Twinned (they wait on thrown weapons and dual wield), every armor property but Gravewalker and Stalwart (they wait on enemy fear sources and forced movement, Milestone 3), and the accessory stats, Ready, Attuned, Resolute and Keen eye. Quiet, Sworn, Essence sense, Renowned, the Tarot amplifier, the event tags and the Whispers curse act outside battle and arrive with expeditions and events (marked `effect` in the content).
- **Placeholder names** for the properties §13.4–13.5 describe without naming (see Q88).

## 2026-11-01 (implementation, Milestone 2b: items) — implementer
- **Item bases are content** (`content/items.json`, 32 bases: 13 weapon types, throwing knives, three shields, light/medium/heavy armor for each of the four slots, and three accessory kinds). A weapon's `power` is an index (Sword = 100) on the enemy power block at the item's level (6 + 3L + 0.1L², §14.2); armor's defense is its class weight (0.5/1/1.5) × slot share (head .2, body .4, arms .2, legs .2) × the defense block (1 + L + 0.08L²). So a Fine sword and full armor at level L keep pace with enemies of level L. Tier multiplies both (Crude 0.9 … Relic 1.3) and each dent takes a tier step off.
- **Item level (`ilvl`) is a stored number on each item**, set when it drops or is bought; the spec gives tiers but not how stats grow with the expedition, and this keeps old gear falling behind as the campaign gets harder. Reading taken: drops will be minted at the expedition's level (Milestone 4).
- **Starting kit**: every Scion promoted at campaign start gets a Crude weapon of their Job's first weapon type and Crude body and head armor of their Job's class (heavy-armor Jobs start in medium: plate is earned). Recruits promoted later get the same kit (wired in when promotion is a move).
- **Carry**: 10 + Might/2; each point of weight over it is −1 Evasion (§13.1 says over-carry slows; the exact penalty is a first pass in `tuning.items`).
- **Gear is visible**: what any visible Scion wears is public; a House's unworn items (its stash) are seen only by that House.
- **Saves are version 2**: people and items are packed as varint strings (codec.ts). The crowded Year-20 test fixture (4 Houses, 12 veterans each in full Fine-to-Relic gear, 16 spare items each) is 38.7 KB of 64 KB.

## 2026-11-01 (implementation, Milestone 2) — implementer
- **XP is flat: 100 per level**, cap 30. First pass: 15 XP a battle won and 60 for finishing an expedition (about 1.3 levels a Year, so a Scion on most expeditions reaches the mid-20s by Year 20, §7.2); JP per §12.1. All in `tuning.progression`.
- **Job multipliers apply to the stats everything else reads**: MP, Sanity, HP, Durability, Evasion and resists come from the multiplied stats, then the Job's HP or MP multiplier (§7.3 "× Job HP mult").
- **Jobs are content** (`content/jobs.json`): multipliers, Speed bonus, permitted weapon types (with `:1h`/`:2h`), heaviest armor class, shields, prerequisites, and the innate and mastery passives. Passives with a plain number (Stalwart, Bulwark, Iron Body, Warfare Veteran, Attunement, Ironhide) carry `mods`; Oath and Warded put Protect or Shell on at battle start. The rest are rules that arrive with their sub-systems.

## 2026-11-01 (Q86 answered) — Josh
- **Lightning is part of Wind.** There are six elements (Holy, Dark, Fire, Water, Earth, Wind). Lightning creatures, spells and the pools' "weak Lightning" use Wind. → SPEC §7.3, §14.5 (read "Lightning" as Wind)

## 2026-11-01 (implementation, Milestone 1) — implementer
Combat-core readings; numbers are in `tuning.ts` (`combat`, `formulas`, `enemies`).
- **Clock scale.** One clock step adds Speed to CT and counts every duration down by **10 ticks**, so a status of 300 ticks lasts about three turns at Speed 10 (§10.8's "per 50 ticks" pulses fall every fifth step). Charges count the same ticks: a 100-tick charge resolves about one turn later at Acuity 0.
- **Melee is row-bound** (§10.3): enemy melee reaches the front-most Scion in each row it occupies; an empty Front in that row exposes Middle, then Back. Scion melee from Middle reaches only E1–E2; from Back it needs a reach weapon. Flyers reach anyone in their rows. So formation is per row: a Back Scion with nobody in front of them in their row is a melee target.
- **Single-target weights** (§10.3): pick a column 45/35/20 (Back-heavy 20/30/50 for `lob`) among occupied columns, an empty column's weight passing to the next one back; then a combatant in it, Provoke ×3.
- **Spells** hit on 90 + 0.5 × Sagacity (Evasion does not apply) and are reduced by the target's 0.5 × Sagacity % (§7.3). Spells carry their own power (`base`); weapon abilities use the weapon's. Enemies scale both by their level factor and have no Sagacity, so only affinity and Shell reduce spells against them.
- **One injury roll per hit.** HP 0 rolls on the hit's location at −1 step (and the Scion goes Down); otherwise a location reaching 0 Durability rolls, at −1 more if it was already Broken (§7.4); then the Resilience check. A telegraphed hit that names a location is −1 step; Defend +1. A Down Scion caught by an AoE rolls on each hit (§10.9). Sanity at 0 rolls on the Sanity table, then the Sagacity check.
- **Last Stand** Scions take no further rolls, and dropping to 0 HP kills them (they were dying at the battle's end anyway, §11.4).
- **Lost turns:** Knockdown and Skip end the next turn and cost 100 CT; Stun, Sleep and Stop freeze CT.
- **Movement** happens before the action in bot plans. A melee combatant with nothing in reach closes in on the nearest foe's rows and Waits.
- **Enemy `stats` replace the role's multipliers** (the §14.1 Hollow Soldier's `hp 1.6 … eva 0.6` are the bruiser's); an enemy that names none takes its role's. Content writes an enemy ability's `side` as `"player"` (§14.1); the rules read that as its foe.
- **Enemy Power follows the formula** (6 + 3L + 0.1L²): 23.5 at L5 and 46 at L10 where §14.2's table shows 23 and 43.
- **Elements are the six of §7.3 and the Glossary** (Holy, Dark, Fire, Water, Earth, Wind). Lightning is Wind (Q86, answered).
- **Stand-in gear for the simulator** (`combat/fixtures.ts`): weapons and armor scaled to the expedition level each party is built for, until Milestone 2's items. Nothing in it is content.
- **First balance run** (`npm run sim`, a 4-Scion party at level 3L against a Barrows Warband, 300 battles each): L1 is on §14.2's target (all wins, 20% HP lost, 4.5 turns per Scion, 0.1 injury rolls a battle). The rolls climb with level (1.1 at L3, 3.7 at L7, 6.3 at L10) and L10 parties lose 19% of Warbands, because enemy damage grows about five times from L1 to L10 while Durability has no level term. See Q87; `formulas.durabilityPerLevel` is the knob (0 as specified).

## 2026-11-01 (implementation, Milestone 0) — implementer
Readings and defaults taken while building; each is a knob in `tuning.ts` or easy to move.
- **Repo layout follows Hardpoint Contract**, not HANDOFF §5's sketch: the rules live in `src/shared/games/sovereign-pact/`, the client in `src/client/games/sovereign-pact/`, and a copy of Vibe Pulse's game interface in `src/shared/` (`game.ts`, `rng.ts`…). The game imports `../../rng.ts` exactly as it will inside Vibe Pulse, so `npm run sync:game` can copy the two folders unchanged (`games-synced.json`). Content therefore sits in `src/shared/games/sovereign-pact/content/` (it ships with the rules); `schemas/` and `tools/` stay at the top level.
- **Saves pack people compactly.** A crowded Year-20, 4-House checkpoint (12 veterans and a full recruit pool per House) measured 114 KB as plain objects. People are now saved as fixed-order arrays with a dictionary of their strings (`codec.ts`), still by content id: 43 KB, which leaves about 20 KB for items, the bestiary and expedition records. `Person.mastered` lists mastered Jobs so their abilities aren't listed one by one. The save-size test fails above 75% of 64 KB so later milestones see the margin shrink.
- **Checkpoint** is the Settlement Phase's first state; once anyone moves, the last one is what's kept (Vibe Pulse keeps the latest non-null).
- **Unset numbers, implementation defaults (first pass):** Accord and Unrest start at 60; Doom at 0. Upkeep per Year: a Scion 4 Gold and 1 Grain, a recruit 1 Grain, the Retired half (rounded up). Income per House is scaled by ×2 / ×1.4 / ×1.1 / ×1 for 1–4 Houses (§4.3 "similar kingdom total"). Each House starts with one Year's income. The Short campaign's mandatory Years are 3, 5, 8 and 10.
- **What another House can't see:** its Gold, debt, Stores and recruit pool (§6.9 lists them among the secrets a Ward leaks), its Ambition and exact score. A recruit's Sanity and MP hide with its stats below Insight 1, since they follow from them. Pact marks show to nobody, their own House included (§14.7a).

## 2026-11-01 (batch 12 answers) — Josh
- Art direction, LPC compositing, effects language, battle HUD, accessibility toggles, SFX mapping and music assignment: **accepted to build and judge on screen** ("let's see what it looks like"; music "can see how it goes"). → SPEC §15–16
- Town Map: hard to imagine from text; **prototype it early** and show it. → §15.6
- **Oryx megapack: Josh confirms we are free to use it.** Credit line stays as drafted. → CREDITS.md

## 2026-11-01 (batch 11 answers) — Josh
- The 12 regions as enemy pools accepted. → SPEC §14.5
- Mandatory arc and fiction accepted; **a settlement event can occasionally force an expedition** (rare). → §3.2, §9.1, §14.7
- **Dark bargains: keep the angle, but out of combat.** Boons for the bargaining House or banes for its rivals; **never guaranteed**, so nobody can be sure one happened; **some are influenced by House traits.** → §14.7a rewritten as "Dark Bargains" (an Omens / expedition event, private)
- Enemy model (one HP pool, weak points, Parts) accepted. → §14.1
- Stat scaling accepted. **Scions must also gain XP by training**, so later recruits are not hopelessly behind, **capped at one level below their Mentor at most.** → §6.6, §8.3
- **Arcana are mini-bosses inside an expedition** (a special node), not whole cards. → §14.9
- Idols accepted. → §14.9
- Exclusions and NPC-portrait use accepted. → §14.0, §14.10
- Hazards accepted as **occasional and interesting, not common**; rate caps added. → §14.8

## 2026-11-01 (batch 10 answers) — Josh
- Slots, carry weight and the satchel accepted. → SPEC §13.1
- **Dual wield any one-hand weapons** (swords, axes, maces…), not only knives. → §13.2
- **Armor and weapon stats are per item**; the class and type tables are guidelines. → §13.2–13.3
- **Items must be really interesting**: varied, flavorful, valuable, squabbled over. **Many unique weapon properties** (multi-hit chance, increased TP, massive crits, extra elemental damage, and more). **Coveted shop items are auctioned** when several Houses want one. Spec writer drafted sealed-bid auctions, House-to-House auctions, blind drafting of unidentified finds, and a property catalogue. → §13.4, §13.4a
- Cursed gear accepted; **removing a curse should be expensive.** → §13.5
- Consumable list accepted as a start; **keep a decent amount of varied, flavorful items** (list extended). → §13.7
- **The host House outfits its Wards**; host gear returns when a Ward leaves, **except cursed items, which go with the Ward.** → §13.8

## 2026-11-01 (batch 9 answers) — Josh
- Base/advanced Job split and prerequisites accepted; **Mentor training is the fast path to advanced Jobs.** → SPEC §12.1
- JP economy accepted. → §12.1
- **Passive budget raised: 5 at level 1, +1 every 6 levels, 10 at level 30** (3 base was too restrictive; 2–3 point passives should be uncommon). → §12.1
- Job table accepted as a start; ability lists to be iterated once built; sub-systems accepted. → §12.2–12.17

## 2026-11-01 (batch 8 answers) — Josh
- Injury roll mechanics accepted. The five tables drew no objections (Q50 unanswered: treated as accepted, open to later edits). → SPEC §11.1–11.7
- **Mortal wound: the Scion dies at battle end regardless**, with an acknowledgement that they fight it out until then (drafted as "Last Stand"). → §11.4
- Permanent-injury cures accepted; **events should also reward cure items** that can be squabbled over or brought home for a favorite injured Scion. → §11.2, §13
- Trauma incidents and Grit-Marked accepted. → §11.8–11.9

## 2026-11-01 (batch 7 answers) — Josh
- **Every party uses the full 3×8 grid** (room for summons and constructs); enemies may occupy several cells; enemy shapes should be column-wide or a third of the grid so empty space isn't safe. → SPEC §10.1–10.2
- **Back row must not be too safe: 45 / 35 / 20**, and the back line is threatened by more than melee single-target attacks. → §10.3
- Turn structure, charging, statuses (values unknown but fine), Down rules, turn forecast accepted. → §10.4–10.9
- Bosses accepted; **their minions are not immune** to the things bosses resist. → §10.10

## 2026-11-01 (batch 6 answers) — Josh
- Expedition cards, types, levels and vote: **try it.** → SPEC §9.1
- **Each House nominates its own Scions** for its seats; nobody votes on another House's roster. Exception: an event can make one House a temporary **Regent** (dictator/monarch). → §9.2
- Node chain accepted. → §9.3
- **No Supply/food resource**; events cover hunger. → §9.3
- Loot ownership, retreat and wipe rules accepted. → §9.9–9.10
- Year-assignment list accepted as a starting point. → §8.3

## 2026-11-01 (batch 5 answers) — Josh
- Resources accepted; the **Commons gets a portion of resources automatically** and the Houses **vote** to spend it. → SPEC §8.1
- Building list and one-build-per-Year accepted. → §8.4
- Shared project economics and shop unlocks accepted. → §8.5–8.6
- **No recorded promises: trades are instant within a Year.** Oathbreaker mechanic removed. → §8.9
- Event cadence accepted; **a tie-breaking vote lowers Accord.** Applied to every vote in the game. → §8.8, §9.1
- **Sanity can recover fully with the right building; slots grow with building tier.** **Every Scion is assigned to something for the Year** (Sanity restore, training, expedition, special events…). → §8.3, §8.10
- Broken-location rule accepted. → §7.4

## 2026-11-01 (batch 4 answers) — Josh
- Starting Scions/recruits table, recruit arrival ~50%/Year, pool cap 8, upkeep as the limiter: **accepted as a starting point.** → SPEC §6.2
- **Insight** via Scriptorium levels 0–3 accepted. → §6.4
- **Ward Loyalty** model accepted. → §6.9
- **Retired Scions are freely usable** either way (field or teach); no conscription gate or Accord cost. Teaching is just their most likely best use. → §6.12
- Stat scale and first-pass formulas accepted. → §7.2–7.3
- Hit location weights accepted; **Durability must not refill automatically** after an injury roll. Spec writer drafted a Resilience check (2×Resilience %, cap 60%) for a 25% refill, else the location stays Broken and every further hit forces another roll. → §7.4
- **Tarot = 22 Major Arcana** accepted. → §6.8
- **Fallen Houses** stay in play accepted. → §6.13

## 2026-10-31 (batch 3 answers) — Josh
- Trait slots: **2 Major, 2 Minor, 1 Major Flaw, 1 Minor Flaw; Bloodline replaces one Major Trait + the Major Flaw.** → SPEC §5.7
- **Flavor/Crunch is set once for the whole campaign** (host table option). → §5.2
- **Seats are purely cosmetic** (customization for fun, no perks). → §5.5
- Elemental affinity numbers accepted (+25 / −25 / −10% MP). → §5.6
- Ambition: **dealt 2, keep 1.** → §5.1
- **One expedition per Year**; other Scions can do gambit-style auto-battles ("Sorties") for a little XP, JP or resources. Doom accepted. → §3.2, §3.3, §6.11
- Emblem builder scope and overlay plan accepted. → §5.4

## 2026-10-31 (batch 2 answers) — Josh
- **20 Years is the default**; a 10-Year Short campaign exists only as the exception. → SPEC §3.1
- A **mandatory expedition can be failed**; failure is very bad for the settlement rather than instant loss. Spec writer reinstated a Doom track as PROPOSED so repeated failure still ends the campaign. → §3.2–3.3
- Solo play replaces Accord with **Unrest**. → §3.3
- **Own repo, synced into Vibe Pulse** like Hardpoint Contract. → §4.2
- **Crisis** pledge resolution accepted (numbers to tune). → §3.5

## 2026-10-31 (batch 1 answers) — Josh
- Full campaign = **20 Years**. Some expeditions are **mandatory, do-or-die**; others are resource runs (building, crafting, shop unlocks; shops must be built). → SPEC §3.1–3.2
- **Accord** track accepted, to be tried in playtest. → §3.3
- **Scoring** (8 categories, secret Ambition, Standing tiers) accepted. → §3.4
- **Subtle sabotage**: Houses can withhold from settlement event resolutions for their own gain, making outcomes worse; invisible to others; outcomes can fail on their own so nobody is ever certain. → §3.5
- **No AI Houses.** Game scales with House count; bots would be poor at combat. → §2, §4.3
- **Build in the Vibe Pulse game shape** from day one. → §4.2
- Terms: Great House = Noble House; Arms = hands; CT = Readiness = clock ticks. → GLOSSARY
- Backgrounds and town art from Oryx megapack (high-fantasy sets) or hand-drawn. `hardpoint music` is out of scope. → §14, CREDITS
- Save/resume: Josh pointed to Hardpoint Contract. Found it in current Vibe Pulse: checkpoint saves (64 KB, host's) and the native-sync model. → §4.1

## 2026-10-31
- **Brief captured.** Josh's initial brief recorded as DECIDED across SPEC §1–16 (pillars, platform, House creation elements, Scion lifecycle, stats, expedition event rules, combat clock and grid, injury locations, 14 Jobs). — Josh
- **Assets located** on Josh's PC under `Desktop\decompilation\assets` and Vibe Pulse at `Desktop\decompilation\vibe-pulse`. Vibe Pulse constraints recorded in SPEC §4.1. — spec writer

## Open questions

Batches 1–12 (answered 2026-10-31 / 2026-11-01): Q1–Q84 closed, see above. Q86 and Q88 answered 2026-11-01; Q90 (who picks an expedition event's option) answered 2026-11-02. The design is handed off; see HANDOFF.md.

- **Q85 (asked 2026-11-01, Milestone 0): how is a House's Standing tier worked out?** §3.4 names the four tiers (Waning / Steady / Rising / Ascendant) but not the rule, and it decides how much the other Houses can read. Built as the default, PROPOSED: a House's Ascendancy divided by the kingdom's mean, Waning below 0.75, Steady 0.75–1, Rising 1–1.25, Ascendant 1.25 and up; Steady when solo or before anyone scores. Alternatives: tiers by rank (the leader is always Ascendant, which tells everyone who leads), or fixed Ascendancy thresholds that rise with the Year (tiers say how well a House does, not how it compares).
- **Q89 (asked 2026-11-01, Milestone 4f): should a House event be private to its House?** §8.8 gives each House its own events (the Cousin's Claim, the Locked Wing…) but does not say whether rivals see them. Built as public (the Town Map's log shows them, and their choices) until Josh decides. Private would make them like the recruit pool: the House sees the event and its outcome, the others see nothing, or only "House X has troubles at home". **Answered 2026-11-01 by Josh: private, with a hint** (rivals see only that the House has troubles at home).
- **Q92 (asked 2026-11-02, Milestone 7f): what is Piety?** §14.7a and §14.9 use it (Pious Houses lose Piety for a Dark Bargain; kneeling to an Idol loses Piety, killing one gains it), but nothing defines it. Recommended: fold it into Renown, so kneeling or a Pious House's bargain costs Renown and killing an Idol gains it. Alternatives: a hidden 0–100 Piety track per House that the Chapel and holy events read; or drop Piety. **Built meanwhile as the recommendation** (Renown, `tuning.idol.renown`). **Answered 2026-11-02 by Josh: fold it into Renown** (as built).
- **Q94 (asked 2026-11-02, Milestone 8aa): how much does a House see of the muster's volunteers?** §6.4's Insight would show a House with no Scriptorium only a name, an age and one trait. Recommended: everyone sees the volunteers' stats and potential (Insight 1), and more traits, growths and Tarot still need a Scriptorium. Alternatives: everything for everyone; or strictly by each House's Insight. **Answered 2026-11-02 by Josh: everything for everyone** (`tuning.founding.musterInsight: 3`).
- **Q93 (asked 2026-11-02, Milestone 7f): which gods are Idols?** §14.9 names six pantheons, the Hindu, Persian and Chinese among them, and Idols are false gods the Houses may kill. Those pantheons, unlike the Greek, Sumerian and Egyptian, are worshipped today. Recommended: their Idols are the myths' own demons and usurpers (a rakshasa king, a div of Ahriman, a demon king of the western road), not their gods. The first three Idols built are a Greek, a Sumerian and an Egyptian god, given titles rather than names (the Thunderer, the Lord Below, the Weigher of Hearts). **Answered 2026-11-02 by Josh: their myths' demons** (the Hindu, Persian and Chinese Idols are demons and usurpers from those myths, never their gods).
- **Q91 (asked 2026-11-02, Milestone 6g): how does a `secret` expedition event resolve?** §9.4: "each player picks secretly; revealed together", for betrayal-shaped events. The picks stay hidden until all are in. It does not say what the reveal does. Recommended: each House's pick happens to its own Scions, and an outcome may depend on what the others chose ("if anyone else took the bribe…"). Alternatives: each House's pick alone decides its result; or a hidden majority vote for the whole party. **Answered 2026-11-02 by Josh: each House's own pick happens to its own Scions, and others' picks matter** (an outcome may depend on what the other Houses chose).
- **Q87 (asked 2026-11-01, Milestone 1): should Durability grow with level?** The simulator finds injury rolls in an ordinary fight climbing from 0.1 at L1 to about 6 at L10, because §7.3's Durability (10–15 + 1.5–2 × a stat) grows slowly while enemy damage grows about fivefold. A level term (+1 or +2 Durability per level on every location) brings L10 to about 2–3 rolls; heavier armor in Milestone 2 may do the rest. Built as specified (no level term) until Josh decides; `formulas.durabilityPerLevel` is the knob. **Answered 2026-11-01 by Josh: no level term (keep it as specified).** Pass 1 had set it to 2; Milestone 3x puts it back to 0 and lowers `combat.enemyLevelFactor` instead.


Implementation items (not design questions):
- LPC sprite runtime: the folder holds one exported male base; runtime recruit generation needs the generator's full layer set exported with its per-layer `CREDITS.csv`.
- Oryx: confirmed free to use by Josh (2026-11-01); the credit line in CREDITS.md stands.
