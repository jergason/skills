---
name: visualize-code
description: Draw code architecture and call stacks from source, stack traces, or profiles. Use when someone wants a visual map of a codebase, a walk through what a function or request calls, a request path across services, or a diagram explaining which calls led to a frame or hotspot.
---

# Visualize code

Use names the reader can find in the code. Caption the diagram with its scenario, e.g. _Cache miss_. Mark gaps, proposed steps and changes in evidence at the affected edge.

## Architecture

Start at a familiar entry point. Use module APIs and deployment wiring to identify who owns the behavior. Draw one level of detail at a time. Label each part with its responsibility and each arrow with an action such as `reads invoices`. Reuse the part’s name if you zoom in.

## Call paths

From the entry point, indent callees under their callers in execution order. To find callers of a symbol, work backward through call sites, registrations and dispatch tables, then draw each route from entry to symbol. Label branches with the condition or deployment setting that selects them. An import alone establishes only a dependency.

## Handoffs

At a queue, callback or RPC, show where execution resumes. Start a separate stack when the thread, task or process changes. A matching destination and subscription show where a message can go. To show which request reached the worker, match a message ID or trace link across the handoff. Retries can share a message ID, so check the delivery attempt when it matters.

## Recorded stacks

Preserve frame order, numbers, source locations and repeated entries. State the reading direction and mark the active frame or failure site. Check the call site before drawing recursion. Python’s `raise error` can add a second entry for the same invocation. Label re-raises, folded frames and async parents in place.

## Profiles and timing

For sampled stacks, draw a weighted call tree or flame graph. Label the unit and show that each parent’s total includes its descendants. Folded counts don’t establish sibling order. For timestamped spans, put elapsed time on one axis and concurrent work in separate lanes so the reader can see which work overlaps.

## Diagram format

Draw in the requested medium, such as Mermaid in Markdown or aligned text for a terminal backtrace. Put `file:line` beside any hop the reader would have trouble finding. See the [reading notes](references/reading.md) for alternate layouts and their sources.
