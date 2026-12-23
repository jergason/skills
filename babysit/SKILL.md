---
name: babysit
description: Babysit one Droplet (drplt/drplt) PR through squash merge, addressing feedback from Devin, Inspect, and human reviewers.
---

# Babysit one Droplet PR

`/babysit [PR number or URL]` delegates the work through squash merge and archival of this BB thread. Act only on the user's handoff. Honor narrower instructions and later holds.

## Identify the PR

If you're in a BB thread, save the thread ID from `bb thread show --self --json`. Verify that this checkout's fetch and push URLs and any supplied PR URL point to GitHub `drplt/drplt`. Default to the current branch's PR.

Set `pr` to its number and `skill_dir` to this file's directory. Read the snapshot with `node "$skill_dir/scripts/snapshot.mjs" "$pr"`. Require an open, same-repo PR from this branch. Don't restack or retarget. Ask about drafts, existing auto-merge, or ambiguous ownership.

## Watch in this turn

Read the diff against the user's intent. Save `headRefOid` as `sha`. Refresh after changes and about once every two minutes while waiting. Retry transient errors. Compare snapshots locally to avoid rereading unchanged discussions.

Read reviews, inline threads, and PR comments. Check edits, replies, and older findings against the code. Before writing, recheck the target and user instructions. Stop and report any base change, return to draft, or closure without merge, even in the queue.

After any push, inspect the changes and restart the watch on the new SHA. Ask about unexpected scope changes.

### Devin

Read the latest review by `devin-ai-integration[bot]` for this SHA. Both "No Issues Found" and "found 1 potential issue" can show `COMMENTED` with a green check.

Match requests by recorded SHA or by push and review times. Wait while a request might cover this SHA. If the next poll confirms no review, request, or run, [request one](https://docs.devin.ai/enterprise/getting-started/get-started) with `gh pr comment "$pr" -R drplt/drplt --body '/devin review'`. Record the request ID and SHA. Request at most once per SHA.

Wait for the latest run to finish. A rerun without a summary counts if the snapshot's `devin` history shows pending then completed analysis on this SHA and another poll finds no new issues. Verify that each earlier finding is fixed or inapplicable.

### Feedback and CI

- Fix issues caused by this PR when one straightforward, low-risk correction fits the requirements. Test the fix and commit and push your changes.
- Explain inapplicable findings in the BB report. Leave reviewers' threads and approvals alone.
- For judgment calls, fixes with wider implications, unrelated failures, persistent blockers, or a missed user deadline, ask via the question tool or a reply. Include a recommendation and evidence link. Pause writes and leave the thread open until the user answers. Then refresh.

## Merge and archive

Require a completed Devin review and passing CI on this SHA. Ignore intentional skips and superseded runs. Hold for requested changes, unresolved concerns, or incomplete evidence.

1. **Report before merging.** Link the PR and review, name the SHA, and summarize fixes (if any), feedback, tests, and CI.
2. Refresh the snapshot and `gh pr checks "$pr" -R drplt/drplt`. Reassess any change to the head, base, feedback, or checks and update the report before proceeding.
3. With everything still clear, run `gh pr merge "$pr" -R drplt/drplt --squash --match-head-commit "$sha"` without further confirmation. Never bypass protections, enable auto-merge, or use `gh stack merge`.
4. Poll the snapshot until GitHub reports `MERGED` with the reviewed head, expected base, `mergedAt`, and `mergeCommit`. A queued merge is still pending. Share the commit link.
5. Outside BB, stop here. In BB, leave the thread open and report any other running tasks or uncommitted or unpushed work. Otherwise run `bb thread archive --self --json` last. Verify `ok`, the saved `threadId`, and a non-null `archivedAt`. Report archive failures separately.
