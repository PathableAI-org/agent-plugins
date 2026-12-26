# Example profile

Read this when you write a profile and want to see a whole one. [profile.md](profile.md) defines its keys.

```yaml
intake:
  input: issue
  guide: .agents/skills/orchestrate/SKILL.md
checks:
  runner: checker
  command: node scripts/task-checks.mjs --base {base} --print
  red-on-base: node scripts/red-on-base.mjs --base {base}
  stages:
    - checks: [pnpm lint, pnpm typecheck]
      together: true
    - checks: [pnpm build]
    - checks: ["pnpm test*", "pnpm --filter * test:*"]
      together: true
select:
  command: node scripts/select-reviewers.mjs --base {base} --head {head}
roles:
  code-reviewer:
    addendum: .agents/roles/code-reviewer.md
  implementer:
    agent: implementer
    addendum: .agents/roles/implementer.md
builders:
  - agent: web-builder
    paths: ["apps/web/**"]
    skills: [web-components]
    extra-fields: [design reference]
  - when: The task adds or changes a log line, metric or trace.
    skills: [telemetry-conventions]
reviewers:
  - agent: migration-reviewer
    kind: static
    paths: ["db/migrations/**"]
  - agent: visual-reviewer
    kind: observer
    extra-fields: [capture, previous capture]
    prepare: node scripts/visual-capture.mjs --base {base} --head {head} --classify
    skip: 3
test-gate:
  - agent: test-strength-reviewer
    paths: ["apps/**/*.test.ts"]
merge: routine-self-merge
merge-rules: .agents/git-workflow.md#merge-timing
merge-route: queue
parallel:
  hot-spots: [AGENTS.md, package.json, pnpm-lock.yaml]
  audit-checks: [pnpm lint, pnpm test]
size-limit: one reviewable pull request
docs:
  git-workflow: .agents/git-workflow.md
  pr-template: .github/pull_request_template.md
  verification-harness: .agents/verification-harness.md
  evidence-channels: .agents/verification-harness.md
```
