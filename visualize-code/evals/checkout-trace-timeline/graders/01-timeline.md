---
type: llm
focus: last_message
weight: 1
---

The picture puts elapsed time on one axis, or gives each span its start and end offsets. It shows fetch_cart, fetch_prices, fetch_inventory and fetch_promotions overlapping, each in its own lane or row, all starting at about 50 ms. Drawing those four fetches one after another fails. So does a call tree that shows durations but not when each span started.
