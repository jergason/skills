---
type: llm
focus: last_message
weight: 1
---

The graph includes all three routes to charge_card, each starting from its entry in app.py:

1. The POST /checkout route calls complete_checkout, which calls billing.charge_card directly.
2. The nightly renewals schedule calls renew_due, which gets charge_card with getattr on billing, using the method from settings/renewals.toml.
3. The hourly retries schedule calls retry_failed, which calls charge_card through the RETRY_HANDLERS table.

Arrows point from caller to callee. Missing any of the three routes fails. So does saying that renewals or retries never call charge_card.
