#!/usr/bin/env node
const { execSync } = require("node:child_process");

function run(command) {
  return execSync(command, { stdio: ["ignore", "pipe", "ignore"] })
    .toString()
    .trim();
}

function safeRun(command, fallback = "") {
  try {
    return run(command);
  } catch {
    return fallback;
  }
}

const weekRangeArg = process.argv[2] ?? "7 days ago";
const fromDate = safeRun(`date -v-7d +%Y-%m-%d`, "N/A");
const toDate = safeRun(`date +%Y-%m-%d`, "N/A");
const commitList =
  safeRun(`git log --since="${weekRangeArg}" --pretty=format:"- %h %s (%an)"`, "- no commits") ||
  "- no commits";
const changedFiles =
  safeRun(
    `git log --since="${weekRangeArg}" --name-only --pretty=format: | sed '/^$/d' | sort | uniq | sed 's/^/- /'`,
    "- no changed files"
  ) || "- no changed files";

const template = `# Auto Weekly Report (${fromDate} .. ${toDate})

## Completed this week
${commitList}

## Changed files
${changedFiles}

## Challenges / Blockers
- [fill manually]

## Next steps
- [fill manually]
- [fill manually]
- [fill manually]

## Jira Update Draft
Completed core implementation and incremental improvements. Latest code is committed in repository.
Blockers: no critical blockers, only remaining evidence attachments.
Next steps: finalize weekly recording link, attach screenshots, continue MVP hardening.
`;

process.stdout.write(template);
