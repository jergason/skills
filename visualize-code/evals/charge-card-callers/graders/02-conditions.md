---
type: llm
focus: last_message
weight: 1
---

Each route names what selects charge_card on that route: `cart.payment_method == "card"` in checkout, `method = "card"` in settings/renewals.toml for renewals, and the `"card"` key of RETRY_HANDLERS, matched against payment.kind, for retries. The retry route may also mention the `attempts < 3` filter. A label on the edge or a note right beside the diagram counts. A route with no selecting condition fails.
