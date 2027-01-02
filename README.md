# agent-plugins

PathAble's agent plugin marketplace (`pathable`). Each plugin lives under `plugins/` and has an entry in `.claude-plugin/marketplace.json`. For Claude, ChatGPT, and Codex setup for company context, see [Install the company context skill](#install-the-company-context-skill).

| Plugin | What it gives agents |
| --- | --- |
| `pathable-context` | When to read PathAble's Notion entry page ("PathAble: context for agents"), how to choose between project and company memory, and how to keep company knowledge up to date. The knowledge itself lives in Notion; this plugin only holds the rules for using it. |
| `pathable-engineering` | Engineering practice shared across PathAble repositories. Its skills are the source of truth for that practice: `verification-principles` (why we verify the way we do), `plan-verification` (what evidence a change needs, and the rules that keep test seams temporary and out of every contract), `property-testing` (when a rule should be checked over generated inputs or operation sequences, and how), `design-models` (when a design is worth a formal model checked across every interleaving, how to scope it and what a pass proves), `review-evidence` (whether a test or a pull request's evidence means anything), `orchestrate` (the loop that leads one task through implementation, checks and review to one pull request, and how it merges, by GitHub's merge queue or a pinned merge), `to-epic`, `to-tickets` and `to-milestone` (person-run skills that turn a settled plan into an epic, split an epic into one-pull-request child issues, and plan a milestone as draft epics, with native sub-issue and blocked-by links), `epic-milestone` (takes a milestone's draft epics to epics one cloud session at a time, then reviews them for consistency), `orchestrate-epic` and `orchestrate-milestone` (skills that deliver an epic's sub-issues or a milestone's issues in parallel within a session budget, each in its own cloud session, then audit the result; a person runs `orchestrate-milestone`, and a person or a milestone session runs `orchestrate-epic`), with the loop's five core subagents (`implementer`, `checker`, `code-reviewer`, `scope-reviewer` and `verifier`) and the role skills (`role-common` plus one per role) that hold their rules, the planning skills `grilling`, `grill-me`, `grill-with-docs` and `domain-modeling` (planning by interview and sharpening a repository's vocabulary), `drift-review` (finding slow drift in one area of a repository), `code-comments` (when a comment earns its place, how to write it, which exports need JSDoc and its shape, in the style of the Effect library) with the `comment-writer` agent (adds or repairs comments in named files and changes no code), and `comment-drift` (checking a Git diff for comments it made false or added false) with the read-only `comment-reviewer` agent. A repository [opts in](#comment-code-and-check-comments-in-a-repo) to the comment style and review through its profile. |
| `requirements` | What users and operators rely on, and the tests that protect it. It needs no modelling tool. Requirements: `write-requirement` (the workflow a person runs: search, grill, draft, settle product decisions, review in five passes that end by shortening the text, get the person's approval, open the pull request; it can also review the terms of every requirement), `requirement-writing` (the style guide: the boundary test, "who would have to be told before this changed?", applied to each criterion and claim, against specs and engineering guidance, authority by merge, one contract per file, the classifications a repo may define, IDs and retiring, sources and confidentiality, optional verification plans, an example), `operations-writing` (a writing guide a repo can name for a classification of its own, for requirements of the people who run and change a system, called operations expectations: diagnosis, health and alerting, deployment and rollback, environments, recovery drills; areas, the `serves` list, criteria that name the need and never the signal, an example), `acceptance-evidence` (writing and judging evidence that cites a requirement: evidence outside the automated tests, such as a manual accessibility review), and the clean-context `requirements-reviewer` (whether the promise is the right one), `terms-reviewer` (what should be named, merged, moved or un-named across all requirements) and `acceptance-reviewer` agents, with two agents that have no tools: `requirement-editor` (proposes only cuts and shorter wording) and the blind `requirement-reader` (lists what a text promises, so that a cut which lost a promise shows). Tests: `assess-tests` (one report on whether the tests protect the repo's claims, for a list of claims, a diff, an area or the whole suite; it changes nothing), `claim-coverage` (what a claim is, a spec claim or, in a repo with requirements and no spec, an acceptance criterion with an ID of its own, when one counts as covered, which mistakes are likely, the smallest protection that would fail for it, when it needs an end-to-end test, how tests cite it and never a requirement, how to tell a claim from an implementation rule, whose test cites no ID, gaps only the person accepts, and what a repo's static check reports) with one skill for each tool, `claims-in-vitest`, `claims-in-cucumber` and `claims-in-typescript` (where the claim ID goes, what the tool protects best, how to cover many inputs, how to see a check fail, and what to do with a test whose code is not built yet), the `claim-breaker` agent (tries, in scratch copies, to write code that passes a claim's tests and breaks the claim, or plants a bug once the code is built, for a claim with an ID or for one given in words with its tests), and the clean-context `test-reviewer` agent (whether each test enforces the claim it cites or is given, which claims nothing protects and which tests could go, with the blind `test-reader` agent, which has no tools). Its five agents that have tools, and the four of `formal-specs` other than its two blind readers, share `reviewer-request` (the request they take with its defaults, the reply they give, the same as any reviewer in the `orchestrate` loop, and the steps for whoever starts them outside it), so a repo can list them, `terms-reviewer` apart, in its orchestration profile. `rule-writing` (sentence forms, a named before-and-after check for each way a rule goes ambiguous, and which checks fit an outcome statement) serves requirements, spec claims, the glossary and grilling. Depends on `pathable-engineering`. |
| `formal-specs` | Planning a feature before development: how the design meets what users and operators rely on. `write-spec` (grill, draft claims, settle terms, write the spec files, check, resolve counterexamples, review, open the pull request), `assess-spec` (one report on whether a spec states its requirements completely, faithfully and simply, for a list of contracts, a diff, an area or the whole spec; it changes nothing), `spec-writing` (the style guide: parts of a spec, claim shapes, design claims with their reason and visible ones the person decides, a table of what an outsider sees for each outcome, evidence tables, literate Alloy and Quint, the five kinds of file, a phase for each kind of run with the environment it assumes and the result it gives, mechanisms that consumers contribute to, and the boundaries that prove one phase builds what the next assumes, what each part becomes in code, a worked example), `spec-check` (run order, witnesses, planted bugs, what a result proves), `alloy-lang` (Alloy 6 reference), `spec-tests` (what a spec adds to the rules in `claim-coverage`: tests cite the spec and never a requirement, expected values from the table of visible outcomes, and how to move an older test over), and the clean-context `spec-checker`, `spec-reviewer`, `translation-reviewer` (whether each formal check says what its claim's sentence says, and which claims only prose holds) and `coverage-reviewer` (whether the claims promise everything the requirements promise, and no more than they need, with the blind `promise-reader` and `claim-reader` agents, which have no tools) agents. Depends on `requirements`, on `pathable-engineering` and on `quint-llm-kit` from Informal's marketplace. |
| `effect` | Skills for Effect v4 TypeScript code: `effect-lookup` (finding the API that matches the installed version: the package's own agent guide, examples and source, the Effect repository at the matching tag, effect.website and the language-service CLI), `effect-v4` (idioms, worked patterns and a review checklist), `effect-schema` and `effect-testing`. Examples are type-checked against the Effect version named in each file. |

## Rules for plugin content

- A plugin is self-contained. Skills never link to files in other repositories or to Notion pages; they may only
  refer to other skills by name and to files inside their own plugin. (`pathable-context` predates this rule and
  still names its Notion entry page.)
- Project repositories point at these skills, not the other way round. A project keeps only what is specific to it
  (its tools, channels, formats and commands) and links here for the shared practice.
- Shared skills tell agents to follow a repository's own guidance where it is more specific.

## Install the company context skill

`pathable-context` uses the Notion connection already available in the active session. On each surface, connect or
enable the Notion app, plugin, or MCP server you use there, and check that its account can open
“PathAble: context for agents” in the Pathable teamspace. Write access depends on that connection.

### Claude

In Claude Code, add the marketplace and install the plugin:

```sh
claude plugin marketplace add PathableAI-org/agent-plugins
claude plugin install pathable-context@pathable
```

In claude.ai, add this repository as a plugin marketplace and enable `pathable-context` if your account offers plugin
installation. Use the Notion connection available in that Claude session.

### Codex CLI and ChatGPT desktop

From a clone of this repository, run:

```sh
codex plugin marketplace add .
codex plugin add pathable-context@pathable
```

In the ChatGPT desktop app, you can also open the clone as a project and use the `pathable` source in the Plugin
Directory to install `pathable-context`. Use the Notion connection available in the active session, then select
the skill from the composer. In the Codex CLI, type `$` and select the installed skill.

### ChatGPT web

- **Workspace with Skills enabled.** Open **Plugins → Skills → Add → Create with editor**. Copy the name, description,
  and instructions from [the source skill](plugins/pathable-context/skills/pathable-context/SKILL.md). Install the
  skill in your workspace and select it from the composer.
- **ChatGPT Project.** Open **Project settings → Project instructions**. Copy the Markdown below the YAML frontmatter
  from [the source skill](plugins/pathable-context/skills/pathable-context/SKILL.md) into the PathAble Project
  instructions, keeping the existing project instructions. Use the connected Notion app in that Project's chats.
  Refresh the copied instructions when the skill changes.

In a fresh chat, ask the agent to open “PathAble: context for agents” from the Pathable teamspace and confirm which
page it read. Try a substantial PathAble request and a mechanical edit in separate fresh chats. The skill calls
for an entry-page read on the substantial request only. If the page is inaccessible, the agent asks for access or
the relevant text.

## Enable in a repo

Add the marketplace and the plugins a repo needs to its `.claude/settings.json`, so every session in that repo gets
them:

```json
{
  "extraKnownMarketplaces": {
    "pathable": { "source": { "source": "github", "repo": "PathableAI-org/agent-plugins" } }
  },
  "enabledPlugins": { "pathable-engineering@pathable": true }
}
```

## Use the orchestration loop in a repo

Enable `pathable-engineering`, then add `.agents/orchestration.yml` to the repo. The profile names the repo's checks,
how reviewers are selected, any extra builders and reviewers (frontend, security, visual, UX and so on), its merge
policy and its owning documents. `plugins/pathable-engineering/skills/orchestrate/profile.md` lists every key. The
`orchestrate` skill stops if a repo has no profile. This repository uses the loop for its own changes: its profile is
`.agents/orchestration.yml`, with its agent rules under `.agents/` and the check script `scripts/check-plugins.mjs`. A
repo whose default branch requires GitHub's merge queue sets `merge-route: queue`, and may list `parallel` hot spots
and audit checks for `/pathable-engineering:orchestrate-epic` and `/pathable-engineering:orchestrate-milestone`.

The code reviewer, the scope reviewer and the check pass run on every task. A repo adds reviewers through its
profile and its own `.claude/agents/`; it cannot remove those three. It declares specialist builders,
and the skills a kind of work needs, under `builders`; each entry says which paths or which type of task it covers, and
a reviewer's entry may say so too. Reviews listed under `test-gate` judge a task's new tests before its code is
written; a repo that lists none has no such step. A repo extends a core role without copying it:
an addendum file named under `roles` in the profile, or, when the role needs different tools, hooks or permissions,
its own agent that preloads the plugin's role skills. The core rules stay in the role skills here.

Fixed questions in each `scenarios.md` protect the rules of the loop, of the planning skills and of how the
`requirements` and `formal-specs` agents work together. In this repository,
`select.table` in `.agents/orchestration.yml` says which changes start a run of them, and
`.agents/orchestrate.md#scenarios` says how a run goes.

## Use the planning skills and drift review in a repo

Enable `pathable-engineering`, then add `.agents/planning.md` for `grilling`, `grill-me`, `grill-with-docs` and
`domain-modeling`. A grilling session works toward one kind of plan (requirement, spec, delivery or milestone); the
plugin holds each kind's default design tree and next step, and the planning file overrides either per kind. It also
names where terms already live, who owns each kind of decision and whether glossary entries are written directly or
proposed. A `## Test seams` section names where the repo lists its open test seams, which `plan-verification` and
`drift-review` read. `plugins/pathable-engineering/skills/grilling/planning-file.md` lists its sections. Without it the
planning skills still run, but with no repo context.

For `to-epic`, `to-tickets`, `to-milestone` and `epic-milestone`, add an `## Issues` section to the planning file with
the repo's labels, risk-tier document, slice layers and template additions; without it they use the base templates,
no labels and no risk tiers. The flow is `grill-me`, then `to-epic` (and `to-tickets` when an epic needs more than one
pull request), or for a milestone `grill-me`, `to-milestone`, `epic-milestone`, then `orchestrate-milestone`.

For `drift-review`, add `.agents/drift-review.md` with the repo's areas, any extra categories, the tools whose output is
context only and the label policy. `plugins/pathable-engineering/skills/drift-review/drift-file.md` lists its
sections. The skill stops if a repo has no drift file.

Plugin skills are invoked with the plugin prefix, for example `/pathable-engineering:grill-me`.

## Comment code and check comments in a repo

Enable `pathable-engineering`, then add entries like these to `.agents/orchestration.yml`, with the globs of the repo's
own TypeScript. The builder entry makes whoever builds matching files load the comment style; the reviewer entry adds
one reviewer to each task that changes them:

```yaml
builders:
  - paths: ["packages/**/*.ts", "packages/**/*.tsx"]
    skills: [pathable-engineering:code-comments]
reviewers:
  - agent: pathable-engineering:comment-reviewer
    kind: static
    paths: ["packages/**/*.ts", "packages/**/*.tsx"]
```

The reviewer blocks on a comment it can prove false, never on a missing one. To document existing code in the loop, add
a `builders` entry above that one with `agent: pathable-engineering:comment-writer` and a `when` such as "The task only
adds or repairs comments". Outside the loop, run `/pathable-engineering:comment-drift` with a base and a head, or a base
alone for uncommitted work. A repo's own comment rules, in its agent guidance, win over the shared style.

## Use the spec workflow in a repo

`formal-specs` depends on three plugins, which install with it: `requirements` and `pathable-engineering` from this
marketplace and `quint-llm-kit` from Informal's `quint-llm-kit` marketplace. This marketplace allows that one
cross-marketplace dependency, but the `quint-llm-kit` marketplace still has to be added, or `formal-specs` installs and
then fails to load:

```sh
claude plugin marketplace add quint-co/quint-llm-kit
claude plugin install formal-specs@pathable
```

On claude.ai, enable `requirements`, `pathable-engineering` and `quint-llm-kit` beside `formal-specs`. `quint-llm-kit`
has no release tags, so the dependency is unpinned and follows its current release.

Then add a `## Specs` section to `.agents/planning.md` (where specs go, the requirements and glossary they cite, the
claim ID format, check commands and tools in use), a `## Tests` section (where tests live, how each kind cites a claim,
how a pending claim is marked, where accepted gaps are recorded and, once it is true, that the tests have moved
over), and optionally a `### Spec` plan under `## Plans` to replace the default grilling tree for a spec.
`plugins/pathable-engineering/skills/grilling/planning-file.md` lists the fields. Run `/formal-specs:write-spec`. The
checks need Java 17 or later for Alloy, Go for `lmt`, and the Quint CLI.

In a repo that keeps a spec, automated tests cite the claims they protect, never a requirement, and a claim names the
requirement it serves. A repo whose
tests already cite requirements moves them one at a time, as `spec-tests`'s `moving-citations.md` says. Those
citations are reported, not failed, until the `## Tests` section holds the line `Tests have moved over to the spec.` The
static check still fails a claim that no test cites, so moving a test also clears its claims.

## Assess a spec by hand

Run `/formal-specs:assess-spec` with one of these:

- requirement files or IDs;
- a diff, commit, branch or pull request, to see its effect on the spec, claims in other files that build on a changed
  model included;
- an area or theme, such as "cancelling": it first lists every requirement that affects the area, with
  the reason for each, and waits for you to go on or stop;
- nothing, for the whole spec.

It runs `coverage-reviewer`, with its two blind readers, and `translation-reviewer`, in parts when there are more than
four requirements. You get one report: requirement problems first, then gaps, translation findings and
advisory findings, with the commit assessed. It changes no file and files no issue. It reads the same planning file
sections as the workflows. `write-spec` runs both reviewers itself in its review step, and a repo runs them on every
spec change by [listing them in its
profile](#run-the-requirements-and-formal-specs-reviewers-from-the-orchestration-loop).

## Assess a test suite by hand

Run `/requirements:assess-tests` with one of these:

- claim IDs, which are acceptance criterion IDs in a repo with requirements and no spec;
- a claim in your own words, with the test you mean, to see whether the test protects it. Without a test, it finds the
  ones that could. This is the way to check a test that cites no ID;
- a diff, commit, branch or pull request, to see its effect on what the tests protect;
- an area or theme, such as "cancelling": it first lists every claim that affects the area, with the reason for each, and
  waits for you to go on or stop;
- nothing, for the whole suite.

It runs two agents, in parts when there are more than six claims. `test-reviewer`, with the blind `test-reader`, reads
the tests and says which rule each one enforces. `claim-breaker` runs them: it plants a bug for each claim whose code is
built, even when a test of it already fails. For a claim whose code isn't built yet, or hasn't followed a change to the
claim, it tries to write code that passes the tests and breaks the claim. `test-reviewer` then judges that code too, and
only a mistake that both call likely counts against the tests. It needs to be able to install and run the repo's tests in a scratch copy.

You get one report: problems in claims first, then unprotected claims, tests that can't fail for the claim they cite,
wrong citations and values, tests of implementation rules, tests that already fail, advisory findings such as duplicate
tests, and a short list of reported-only gaps, as `claim-coverage` defines them, with the commit assessed. It changes no
file and files no issue. It reads the planning file's `## Specs`, `## Requirements` and `## Tests` sections. A repo runs
both agents on every change to its spec, tests or code by [listing them in its
profile](#run-the-requirements-and-formal-specs-reviewers-from-the-orchestration-loop).

## Use the requirements workflow in a repo

It comes with `requirements`, which installs with `pathable-engineering` and needs no modelling tool:

```sh
claude plugin install requirements@pathable
```

On claude.ai, enable `pathable-engineering` beside `requirements`. Then add a `## Requirements` section to
`.agents/planning.md`: the requirements root, the ID format and area tokens, the template, where evidence that cites a
requirement lives and how it cites an ID, and any extra rules. A repository's own tool conventions for evidence (tag
format, partial marker, step folders) go in an addendum the section names. Run `/requirements:write-requirement`.

In a repo with no spec, the tests protect the acceptance criteria themselves. Each criterion has an ID of its own, such
as `REQ-BOOK-005.3`, which tests cite. Add a `## Tests` section too: where tests live, how each kind cites a criterion,
how one whose code isn't built yet is marked, and where accepted gaps are recorded. A criterion that no automated test
can show is such a gap, with how it is checked instead. Then `test-reviewer`, `claim-breaker` and
`/requirements:assess-tests` check the tests against the criteria, as they do against a spec's claims.

Three choices are off until the section makes them:

- **Classifications.** List the repo's own, such as Functional, Regulatory or Operations. Each needs only a name, and may
  also give who relies on it, its folder, ID format, template, extra fields and a writing guide. When every one says who
  relies on it, the reviewer also asks whether each statement is in the right one. Without a list, all requirements are
  one group, and what an operator relies on is a requirement like any other.
- **Verification Plan.** The line `Verification Plan: on` makes every requirement say what evidence would show it holds,
  or record a person's reason for leaving that out.
- **Retired folder.** The line `Retired folder: <path>` keeps retired requirements there. Without it they are deleted,
  and Git history keeps their IDs from being used again.

To keep operations expectations apart from other requirements, add a classification for them with its own folder and ID
format, the extra fields `area` and `serves`, and `requirements:operations-writing` as its writing guide.
`plugins/requirements/skills/requirement-writing/classifications.md` has the rules and an example, and
`plugins/pathable-engineering/skills/grilling/planning-file.md` lists the section's other fields.

## Run the requirements and formal-specs reviewers from the orchestration loop

The eight agents of `requirements` and `formal-specs` listed below take the loop's own reviewer
request, so a repo can list those of the plugins it enables in `.agents/orchestration.yml`. A change to a spec,
requirement, evidence or test file then gets its specialist review, and its builder loads the matching
style guide. Copy the entries the repo needs, replace each `<...>` with the repo's own folder, and keep the planning
file's sections current, since the agents read their locations there:

```yaml
builders:
  - paths: ["<spec root>/**/*.md"]
    skills: [formal-specs:spec-writing, formal-specs:spec-check]
  - paths: ["<requirements root>/**"]
    skills: [requirements:requirement-writing]
  - paths: ["<folder of a classification with a writing guide>/**"]
    skills: [requirements:requirement-writing, <the writing guide, such as requirements:operations-writing>]
  - paths: ["<evidence folder>/**"]
    skills: [requirements:acceptance-evidence]
  - paths: ["<tests folder>/**"]
    skills: [requirements:claim-coverage]
  - paths: ["<Vitest test files>"]
    skills: [requirements:claim-coverage, requirements:claims-in-vitest]
  - paths: ["<feature files>", "<step definition files>"]
    skills: [requirements:claim-coverage, requirements:claims-in-cucumber]
  - paths: ["<type test files>", "<files with types that cite a claim>"]
    skills: [requirements:claim-coverage, requirements:claims-in-typescript]
reviewers:
  - agent: formal-specs:spec-reviewer
    kind: static
    paths: ["<spec root>/**/*.md"]
  - agent: formal-specs:translation-reviewer
    kind: static
    paths: ["<spec root>/**/*.md", "<glossary file>"]
  - agent: formal-specs:coverage-reviewer
    kind: static
    paths: ["<spec root>/**/*.md", "<glossary file>", "<requirements root>/**", "<folder of each classification that sets one>/**"]
  - agent: requirements:requirements-reviewer
    kind: static
    paths: ["<requirements root>/**", "<folder of each classification that sets one>/**"]
  - agent: requirements:acceptance-reviewer
    kind: static
    paths: ["<evidence folder>/**"]
  - agent: requirements:test-reviewer
    kind: static
    paths: ["<spec root>/**/*.md", "<glossary file>", "<tests folder>/**", "<accepted gaps file>", ".agents/planning.md", "<files with types or constraints that cite a claim>", "<product code the claims are about>"]
    extra-fields: [cheats, stated-claims]
  - agent: formal-specs:spec-checker
    kind: observer
    paths: ["<spec root>/**/*.md"]
  - agent: requirements:claim-breaker
    kind: observer
    paths: ["<spec root>/**/*.md", "<tests folder>/**", "<files with types or constraints that cite a claim>"]
    extra-fields: [earlier-tests, stated-claims]
test-gate:
  - agent: requirements:claim-breaker
    paths: ["<tests folder>/**", "<files with types or constraints that cite a claim>"]
    extra-fields: [earlier-tests, stated-claims]
  - agent: requirements:test-reviewer
    paths: ["<tests folder>/**", "<files with types or constraints that cite a claim>"]
    extra-fields: [cheats, stated-claims]
```

`test-gate` is optional. It runs those two agents once the tests are written and before the code, so a weak test is
fixed while nothing depends on it. Code that passes the tests and breaks a claim blocks only when it is a likely
mistake, and in a later round only when it blocked before or the last fix let it in. To tell, `claim-breaker` takes the
previous round's tests as `earlier-tests`. Smaller gaps are reported, and don't stop the code. The agents stay under
`reviewers` too, since the planted bugs need the code. A repo without the key has no gate.

The evidence folder holds evidence outside the automated tests, such as records of manual reviews. A repo where some
tests still cite a whole requirement, and not a claim, lists those tests there too. In a repo without a spec, leave out
the `formal-specs` entries and use the requirements root wherever an entry for `test-reviewer` or `claim-breaker` has
the spec root.

`spec-checker` is an `observer`, so its slower run starts once static review is clean. It repeats checks the repo's own
check command may already run. What it adds is the planted bugs and the judgement of what each check is worth, so a repo
can leave it out. `claim-breaker` is an `observer` too, and it reads the planning file's `## Tests` section.

List a `claims-in-...` entry only for a tool the repo uses. A tool with no skill here needs no entry of its own:
`claim-coverage` works without one.

`requirements-reviewer` checks what a requirement promises and that each sentence has one reading. The other passes, for
terms, sentence form and length, run only in `/requirements:write-requirement`, so make changes to requirements there.
`terms-reviewer`, `requirement-editor` and `requirement-reader` never go in the profile.

`translation-reviewer` alone raises a finding for a claim that nothing holds, and `coverage-reviewer` alone for a promise
the claims don't cover, so a repo that lists `spec-reviewer` lists all three.

`coverage-reviewer` stops twice before its report, each time for a blind agent, `promise-reader` or `claim-reader`.
`test-reviewer` stops once, for `test-reader`. The stop reply itself tells the lead what to do: which agent to start, the
file that holds its whole prompt, how to pass the answer back and what to do when the agent can't be started. A review
is finished only when a reply holds the findings block. The three readers never go in the profile. The lead starts them
because cloud sessions don't let a subagent start another.

`test-reviewer` judges tests by reading and `claim-breaker` by running them. When `claim-breaker` reports code that passes
the tests and breaks a claim, the lead sends that code and its case to `test-reviewer` as `cheats`, in any review round and in
the test gate, without what `claim-breaker` concluded. `test-reviewer` then says whether the case really breaks the
claim and whether the mistake is a likely one. It blocks only when both agents call the mistake likely. The field is
`none` otherwise.

A test of an implementation rule cites no ID, so the two agents can't look up what it is for. With `stated-claims` among
their `extra-fields`, the lead gives both of them the claim in words, quoted from its source, such as the task, with the
tests meant to protect it, and they judge those tests as they judge the tests of any claim. Without the field, or
when the lead leaves a test out, `claim-breaker` lists the test under "No claim given".

## Pointer for each repo

Add this to a repo's `CLAUDE.md`:

```
For company-wide context (who PathAble is, principles, decisions, what may be public),
use the pathable-context skill. Keep facts about this repo in this repo.
If Notion isn't reachable, say so and ask instead of guessing.
```

And this to `AGENTS.md` for Codex and other agents that read it:

```
Use the pathable-context skill before substantial PathAble work. If the skill is unavailable, open
"PathAble: context for agents" in the Pathable Notion teamspace using the connection available in this session.
Keep facts about this repo in this repo. If the entry page is inaccessible, say so and ask for the relevant guidance.
Get human approval before copying private Notion content into this repo.
```

Keep these pointers free of private details: repos may be public.
