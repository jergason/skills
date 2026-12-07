---
type: llm
focus: last_message
weight: 1
---

The answer tells the reader that the folded profile doesn't show the order in which load_rows, render and audit.record ran. Folded stacks are counts, and a flame graph's left-to-right order is not time. The answer may suggest a likely order from the names, if it labels that order as a guess the profile doesn't show. Presenting a run order as something read from the profile fails. Silently drawing the steps as a sequence also fails.
