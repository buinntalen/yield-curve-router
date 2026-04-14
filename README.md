# YieldCurve Router

`YieldCurve Router` is a Soroban starter repo for an automated yield-routing
contract that moves user stablecoins to the highest-APY lending pool in a
single transaction.

The repo keeps the scaffolded frontend and developer tooling in place so the
contract, test, and UI workstreams can grow together.

## Overview

The intended system has three layers:

- On-chain routing logic that evaluates supported lending pools and executes the
  best available route.
- Safety checks for slippage, pool availability, and stale yield data so a swap
  only executes when the chosen route is still valid.
- A lightweight frontend and debug surface for local testing, contract
  inspection, and transaction tracing.

## Architecture

- `contracts/`: Soroban contract crates. The production router should live here
  alongside focused test coverage for pool selection, quoting, and failure
  paths.
- `src/contracts/`: Generated or hand-authored TypeScript client bindings used
  by the frontend.
- `src/pages/`: Route-level UI, including the homepage and debug views.
- `src/components/`: Shared UI components and wallet interaction pieces.
- `target/`: Build artifacts, WASM outputs, and generated contract metadata.

The current scaffold still ships with example contracts. Treat those as
development scaffolding while the real YieldCurve Router contract is implemented.

## Getting Started

1. Install the project dependencies.

```bash
npm install
```

2. Build the contracts and generated clients.

```bash
npm run install:contracts
```

3. Start the local development loop.

```bash
npm run dev
```

4. Run quality checks before opening a pull request.

```bash
npm run lint
npm run typecheck
npm run build
```

If you are working on contract behavior, add or update Soroban tests for the
route selection and slippage paths before merging.

## Roadmap

- Replace scaffold examples with the YieldCurve Router contract and support
  crates.
- Add pool integration adapters for the first supported lending venues.
- Expand test coverage for quote freshness, slippage handling, and edge-case
  reverts.
- Wire the frontend to surface route previews, execution status, and failure
  diagnostics.

## Wave Issue Strategy

This repo uses issue waves to keep work ordered and reviewable:

- Wave 1: contract logic, APY comparison rules, and routing primitives.
- Wave 2: security hardening, property tests, and adversarial scenarios.
- Wave 3: integration polish, slippage edge cases, and UX or documentation
  cleanup.

When filing an issue, keep it small enough to finish in one change set and
prefer one behavior, one test target, or one fix per ticket.

## Repository

- GitHub: [buinntalen/yield-curve-router](https://github.com/buinntalen/yield-curve-router)
- Owner: `buinntalen`
- Project email: `buinntalen@qubzes.com`
