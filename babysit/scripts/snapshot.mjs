import { execFileSync } from "node:child_process";

const [pr, ...extra] = process.argv.slice(2);
if (!/^[1-9][0-9]*$/.test(pr) || extra.length) {
  console.error("Usage: node snapshot.mjs <Droplet PR number>");
  process.exit(2);
}

const repo = "drplt/drplt";
const gh = (...args) =>
  JSON.parse(
    execFileSync("gh", args, {
      encoding: "utf8",
      stdio: "pipe",
      maxBuffer: 32 * 1024 * 1024,
    }),
  );
const pages = (...args) => gh("api", "--paginate", "--slurp", ...args);
const rows = (path) => pages(`repos/${repo}/${path}?per_page=100`).flat();

const threadPages = pages(
  "graphql",
  "-F",
  `pr=${pr}`,
  "-f",
  `query=
  query($pr: Int!, $endCursor: String) {
    repository(owner: "drplt", name: "drplt") {
      pullRequest(number: $pr) {
        headRefOid headRefName baseRefName
        reviewThreads(first: 100, after: $endCursor) {
          pageInfo { hasNextPage endCursor }
          nodes {
            isResolved isOutdated
            comments(first: 1) { nodes { databaseId } }
          }
        }
      }
    }
  }`,
).map((page) => page.data.repository.pullRequest);

const { headRefOid, headRefName, baseRefName } = threadPages[0];
const devin = rows(`commits/${headRefOid}/statuses`)
  .filter((s) => s.context === "Devin Review")
  .map(({ creator, state, description, created_at, target_url }) => ({
    author: creator?.login,
    state,
    description,
    created_at,
    target_url,
  }));

const reviews = rows(`pulls/${pr}/reviews`).map(
  ({ id, user, state, commit_id, submitted_at, body, html_url }) => ({
    id,
    author: user?.login,
    state,
    commit_id,
    submitted_at,
    body,
    html_url,
  }),
);
const comment = ({ id, user, created_at, updated_at, body, html_url }) => ({
  id,
  author: user?.login,
  created_at,
  updated_at,
  body,
  html_url,
});
const conversation = rows(`issues/${pr}/comments`).map(comment);

// Join REST replies to GraphQL's thread resolution by the first comment's ID.
const roots = new Map(
  threadPages.flatMap(({ reviewThreads }) =>
    reviewThreads.nodes.map(({ isResolved, isOutdated, comments }) => [
      comments.nodes[0].databaseId,
      { isResolved, isOutdated },
    ]),
  ),
);
const comments = rows(`pulls/${pr}/comments`);
const rootIds = new Set(comments.filter((c) => !c.in_reply_to_id).map((c) => c.id));
if (rootIds.size !== roots.size || comments.some((c) => !roots.has(c.in_reply_to_id ?? c.id))) {
  throw new Error("Incomplete review threads. Refresh before acting.");
}
const inline = comments.map((c) => {
  const root = c.in_reply_to_id ?? c.id;
  return {
    ...comment(c),
    root,
    ...roots.get(root),
    path: c.path,
    line: c.line,
    review: c.pull_request_review_id,
    commit_id: c.commit_id,
  };
});

const pull = gh(
  "pr",
  "view",
  pr,
  "-R",
  repo,
  "--json",
  [
    "number",
    "url",
    "headRefName",
    "headRefOid",
    "baseRefName",
    "isCrossRepository",
    "state",
    "isDraft",
    "mergeable",
    "mergeStateStatus",
    "reviewDecision",
    "reviewRequests",
    "statusCheckRollup",
    "autoMergeRequest",
    "mergedAt",
    "mergeCommit",
  ].join(","),
);
if (
  [...threadPages, pull].some(
    (p) =>
      p.headRefOid !== headRefOid || p.headRefName !== headRefName || p.baseRefName !== baseRefName,
  )
) {
  throw new Error("PR changed during the read. Refresh before acting.");
}

const { statusCheckRollup, ...metadata } = pull;
const checks = statusCheckRollup.map((c) =>
  c.context ? [c.context, c.state] : [c.workflowName, c.name, c.conclusion || c.status],
);
console.log(JSON.stringify({ ...metadata, checks, devin, reviews, conversation, inline }, null, 2));
