# WAVE Issue Template

## Title

YieldCurve Router: <short, action-oriented title>

## About

YieldCurve Router is an automated yield-routing Soroban contract that moves
user stablecoins to the highest-APY lending pool in a single transaction. Use
issues to capture one clear behavior, bug, or improvement at a time so routing
logic, security work, and edge-case fixes can be reviewed independently.

## Strategy

1. Open issues in small waves: contract logic first, then security testing, then
   integration and slippage cleanup.
2. Keep each issue narrowly scoped to one contract path, one test target, or one
   user-facing fix.
3. Include expected behavior, acceptance criteria, and any relevant pool or
   quote assumptions.
4. Prefer issues that can be verified with a deterministic test or a concrete
   reproduction path.
