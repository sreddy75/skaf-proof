# skaf-proof — v3 SDLC project

<2–3 sentences: who it is for, what it does, stage. Tool-neutral. No playbook install steps here.>

## Source of truth

1. Code + this file
2. `specs/open/<current>` — what you are building now
3. Product docs / `DECISIONS.md` — cite; do not re-decide

## Invariants (product)

- <FILL: untouchable behaviours — data you must not lose, money you must not invent, auth you must not bypass>
- <FILL: definition of done for a part — tests, verify evidence, PR shape>

## Stop list

Stop only for: one-way doors; declared sensitive paths (while the SDLC plugin is installed, see its sensitive-paths file); untouchables above. Everything else: decide, list the call, continue.

## After handover

When the SDLC plugin footprint is gone, keep the stop list and sensitive paths in this file and product CI.
