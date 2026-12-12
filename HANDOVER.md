# Handover — skaf-proof

Written 2026-12-12 (Australia/Brisbane) when the SDLC kit footprint was removed. The product stands alone after this file.

## Run

- Install: none (plain TypeScript sources; Node for checks)
- Dev: edit `src/`; entry is `src/index.ts`
- Test: `node scripts/verify-greet.mjs`
- Build / release: UNKNOWN — throwaway proof
- Deploy: UNKNOWN — throwaway proof

## What protects what

| Check | Protects | Why it stays |
|---|---|---|
| `ci.yml` / verify | `src/index.ts` + `src/greet.ts` | Product must keep the greet helper |
| `scripts/verify-greet.mjs` | `greet` returns `Hello, ${name}!` | Spec P1 invariant |

## Credentials

| Secret / account | Who holds it after handover | Notes |
|---|---|---|
| none | n/a | Throwaway public proof |

## Decisions still in force

- Remote step-7 proof only: minimal greeter, not a shipped service.

## Drill result

Handover drill last passed at `66a1471` on 2026-12-12 (Australia/Brisbane) before path removal; stripped-tree commands re-ran in this commit.
