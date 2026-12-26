# Specialists

Read this when the profile has `builders`, or a `reviewers` entry with `paths` or `when`, at [Start](SKILL.md#start)
step 5 and at [Round](SKILL.md#round) steps 1, 2 and 5. With neither, skip it.

[profile.md](profile.md#adding-a-builder) defines the entries. A **builder** is whoever [Assign](#assign) gives a part
of the task to: the agent a `builders` entry names, the default implementer or you. A builder agent plays the
implementer role for its part, so every rule about the implementer holds for each one, its brief and its reply.

## Check

At Start, before anything is built:

1. Confirm that every `builders` and `reviewers` entry is well formed, as [profile.md](profile.md#keys) defines it.
2. [Match](#match) the entries.
3. Confirm that every agent and skill an entry that applies names is available in this session. An agent is available
   when the Agent tool lists it. A skill is available when the session's skill list names it or the Skill tool loads
   it. `lead` needs no check.

A malformed entry, or an agent or skill that is not available, is the `subagent`
[stop](SKILL.md#stop-points-that-stay): name the entry and what is wrong or missing. Never put the default implementer
in a missing builder's place, leave out a skill or go on without a reviewer, unless the person's answer says so.

## Match

An entry applies when either of these holds:

- one of the task's files matches one of its `paths` globs;
- the answer to its `when` sentence, asked of the task, is yes.

At Start, match every entry against the expected paths and the task text. Tell the person which entries apply, with
the reason for each `when` match. When the task gains files later, match and check the `builders` entries again for
those files before anyone builds them.

After each commit, match the `reviewers` entries again, against the committed diff and the task text. When you are
unsure whether a reviewer's `when` fits, the reviewer runs. The matches join the [selection](review.md#selection):
they add roles to it and never remove one. Check a reviewer that newly applies as [Check](#check) step 3 says before
you start it.

## Assign

Divide the task into parts so that each file belongs to one part and each part has one builder. With a
[test gate](test-gate.md#the-tests-part), do this once for its tests part and once for its code part. A `builders` entry
that applies by `paths` applies to the part that holds the matching files; one that applies by `when` applies to the
part that does the work its sentence describes. For each part:

- **Who builds it.** The first entry in the profile's list that applies to the part and names an `agent`. When none
  does, the default implementer: `roles.implementer.agent`, or the plugin's implementer. When the agent is `lead`,
  you write the part.
- **Which skills it loads.** The `skills` of every entry that applies to the part, including an entry with no `agent`
  and an entry whose agent does not build it.

A part that you write under one of the exceptions in [build.md](build.md#what-you-keep) keeps its skills: load them
before you edit.

## Hand over

1. Order the parts so that each comes after the parts it depends on. Run the builders one at a time in that order.
2. Send each builder the [implementer brief](build.md#implementer-brief) for its part alone, with the part's skills
   under `skills` and, after the `brief-extras`, the `extra-fields` of the entry that names it.
3. List every file an earlier builder left uncommitted under `earlier work`, as `keep`, apart from the signature files
   [the test gate](test-gate.md#after-the-gate) lists as `rework`.
4. Run the [check pass](build.md#check-pass) once, after the last builder has replied. The reviews then read the whole
   diff, not a part of it.

A builder that replies that it could not load a skill has found one that is not available: stop as [Check](#check)
says.

## Fix

A failed check, an accepted finding or a failed claim goes to the builder that wrote the part the fix changes. When a
fix changes more than one part, brief each part's builder in the order above. Start the builder fresh when another
writer has changed the tree since it replied, as [build.md](build.md#resume-or-start-fresh) says. Each builder keeps
its own place on [the ladder](models-and-effort.md#the-ladder): one that steps up moves no other, and past its ceiling
you take back its part alone.
