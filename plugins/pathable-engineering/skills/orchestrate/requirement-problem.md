# Requirement problem

Shared by the `orchestrate`, `orchestrate-epic` and `orchestrate-milestone` skills and by the `formal-specs` plugin's
`write-spec` skill and the `requirements` plugin's `acceptance-evidence` skill. Read it at the `requirement-problem`
[stop point](SKILL.md#stop-points-that-stay): when a role reports a requirement problem, when you find one yourself, or
when you coordinate a lead that reports one.

[Requirement problems](../role-common/SKILL.md#requirement-problems) in `role-common` says what one is and gives the
form of the report. Write one you find yourself in that form.

## The stop

1. **Tell the person at once**, without waiting for reviews or checks still running. Pass the report on as written,
   with the three [answers](#answers) and which one you recommend. When you hold several reports, send them together.
2. **Dependent work stops.** Work depends on the contract when its result would differ between the readings: a claim, a
   model, a test, code, an acceptance criterion. When you are unsure, it depends. The task's pull request is not
   [ready](merging.md#ready) while any of its dependent work still waits.
3. **Independent work already under way may continue**: a part already being built or reviewed, with its checks and
   fixes.
4. **Nothing new starts**, not even independent work: no other part of the task, no other issue and no session. This
   holds until the stop [ends](#answers).

A problem the person has already answered does not reopen the stop when another role reports it: apply the recorded
answer and give it to that role as the answer to its report.

No other [stop point](SKILL.md#stop-points) holds back new independent work.

## Answers

Offer these three:

- **Say which reading holds.** The dependent work goes on by that reading, and work that follows it does not contradict
  the contract. The contract's text stays as it is; the pull request names it as still to be corrected.
- **Start a requirement session.** The person runs the workflow that writes the contract, and the dependent work waits
  until the changed contract merges. Ask in the same question whether other new work may start meanwhile.
- **Continue without it.** The dependent work is left out. Name what the task then does not deliver, such as an
  acceptance criterion.

The stop ends only when the person says to continue. The first and the third answers say so. The second does only when
the person also says that other work may start; without that, ask whether to continue once the changed contract merges.
After the second answer the dependent work waits for that merge, whether or not other work goes on. Recommend an
answer, never a reading or a wording. No answer lets you or a role edit the contract.

The dependent work goes on after the first answer, or after the second once the changed contract has merged and the stop
has ended:

1. After the second answer, merge the default branch into the task's branch, as
   [Keeping up to date](merging.md#keeping-up-to-date) says, so that every role reads the changed contract.
2. Have the dependent parts built. A builder gets the answer as [build.md](build.md#resume-or-start-fresh) says.
3. Start each reviewer or observer that listed work under `waiting`, or that had already judged the dependent work,
   again, with the answer in `previous` and `since: none`, even when the diff has not changed.

## Coordinated runs

- **A lead** reports the stop at once, with the report, to the session that coordinates it. The question reaches the
  person by the route the lead's prompt gives; a lead whose prompt has it ask the person directly does both, and also
  passes on the person's answer.
- **The coordinating session** starts no new issue, not even a ready independent one with a slot free, and parks no lead
  to make room for one. Leads already working on independent issues go on, through their merges, and a parked one may
  resume. It sends the report to each lead whose issue depends on the contract; that lead stops its dependent work and
  does not ask the person again.
- **An epic session that a milestone session started** also reports the stop, with the report, and later the answer, to
  the milestone session.
- **The milestone session** passes the report to each other running epic session and tells it to start no new issue
  until the stop has ended. That epic session passes the report to its own leads whose issues depend on the contract.
- **The question** names every issue known to depend on the contract and asks which of them the answer covers, as
  [Standing decisions](standing-decisions.md) says. A dependent issue the answer does not cover stays
  stopped, and is put to the person in a question of its own.
- **The answer** goes, word for word, from each session to every session it sent the report to or had it from,
  other than the one the answer came from, and so does the news that the changed contract merged or that the stop has
  ended.
- The answer [blocks](parallel-delivery.md#questions-that-block-work) every issue the stop keeps from starting.
