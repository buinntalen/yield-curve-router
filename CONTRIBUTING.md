# Contributing

Thanks for helping improve `YieldCurve Router`.

## Setup

1. Install dependencies with `npm install`.
2. Install contract workspace dependencies and generated clients with
   `npm run install:contracts`.
3. Use `npm run dev` for the frontend loop and `npm run build` before opening a
   pull request.

## Coding Expectations

- Keep contract changes small, testable, and deterministic.
- Prefer explicit error handling for routing, stale quotes, unsupported pools,
  and slippage reverts.
- Match existing TypeScript and Rust formatting conventions.
- Update docs or examples whenever a change alters user-facing behavior.

## Testing Expectations

- Add or update contract tests for any routing, quote, or failure-path change.
- Add frontend checks only when the UI changes materially.
- Run `npm run lint`, `npm run typecheck`, and `npm run build` before asking for
  review.

## Scoped Issue Categories

Use one of these scopes when opening an issue so work stays easy to triage:

- `contract`: routing logic, pool selection, price checks, or execution flow
- `security`: audit findings, adversarial scenarios, or hardening work
- `slippage`: minimum output, tolerance handling, and bad-price protection
- `integration`: pool adapters, client wiring, or network connectivity
- `frontend`: homepage copy, explorer polish, or wallet interaction
- `docs`: README, contributor guidance, or issue template updates

## Pull Requests

- Link the issue number or explain the change clearly in the PR description.
- Include test output or a note explaining why a test was not needed.
- Keep the diff focused on a single issue whenever possible.
