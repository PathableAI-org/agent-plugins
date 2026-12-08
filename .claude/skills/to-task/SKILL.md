---
name: to-task
description: File a plan settled by grilling as an agent-plugins issue that the orchestrate loop can take as its task. Use after grill-me or grill-with-docs settles a change or a new plugin, or when a person asks to turn a plan into a task.
disable-model-invocation: true
---

# To task

Turn the plan settled in this conversation into one GitHub issue in `PathableAI-org/agent-plugins`, written so the
`pathable-engineering:orchestrate` loop can take it as a confirmed task. Do not grill again: use what the person
settled, and ask only about a heading the conversation left open.

## Size

One issue is one pull request: normally one plugin, under about 25 changed files. When the plan is larger, propose the
issues it splits into, each releasable on its own, with the order they land in, and file them only once the person
agrees. Link later issues to earlier ones under Dependencies.

## The issue

Title: what an agent will do differently, as a short imperative sentence in sentence case.

Body, with these headings in this order:

```markdown
## Outcome

What an agent will do differently, and why.

## Scope

The plugins and files that change, and where each new rule lives.

## Out of scope

What the change leaves alone, including tempting nearby fixes.

## Acceptance criteria

1. Numbered, each one observable in the files or in a session.

## Protected evidence

The scenario IDs and expected answers the change must keep, and the IDs it changes on purpose with their new answers;
or none.

## Version change

Each plugin, its current version and the new one.

## Consumers

Each consumer repository the change reaches, whether it breaks a name it uses, and the follow-up it needs; or none.

## Dependencies

Issues that must merge first; or none.
```

The repository is public. Leave out private details, client and partner names, and anything from Notion beyond what
the person says may be public.

## Filing

1. Show the person the title and body of each issue and wait for their yes. Their yes confirms the task.
2. File each with `gh api repos/PathableAI-org/agent-plugins/issues -f title=<title> -F body=@<file>`, and add the
   person as assignee.
3. Reply with each issue's link and the command that starts the loop on it:
   `/pathable-engineering:orchestrate <issue URL>`.
