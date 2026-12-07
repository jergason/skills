# Papercuts

Small frictions whose plausible fixes would change version-controlled files in this repository. Logged via `papercuts`.

2026-11-25T20:09:16.230Z - claude-opus-5-5 - Jamison Dance

ui-hill-climb/evals: most llm graders use `focus: trace`, but `claude plugin eval` elides the middle of long traces (e.g. "[…274 messages elided…]"), so graders checking mid-run content can fail or pass blind. Point them at a fixed output file (`{source: file, path: ...}`) or `last_message`; note `focus: files` only lists created file names, not contents.

2026-11-25T23:17:42.313Z - claude-opus-5-5 - Jamison Dance

EVALS.md names the root-only /usr/local/bin EACCES snag that stops every Bash-granting `claude plugin eval` run, but gives no workaround. Add the PATH-filtering one-liner (drop unlistable PATH dirs for that one command) to EVALS.md, or a small scripts/eval.sh wrapper that does it.

