---
type: llm
focus: last_message
weight: 1
---

The diagram follows the IDs from the batch entry point through eligibility filtering to the ledger writer and the payouts table in payouts.sqlite3. A call diagram can show the filter and writer as two calls from the batch. A data-flow diagram can show filtered IDs passing to the writer. The answer explains how deploy/production.toml selects the ledger registry entry. A separate local CSV branch or note is fine. Showing CSV as a production output, claiming the filter calls the writer, or drawing the filter as a separate service fails.
