# Requirement problem

Read this at the `requirement-problem` [stop point](SKILL.md#stop-points-that-stay): when a role reports a requirement
problem, when you find one yourself, or when you coordinate a lead that reports one. The `formal-specs` plugin's
spec-writing workflow follows it too.

[Requirement problems](../role-common/SKILL.md#requirement-problems) in `role-common` says what one is and gives the
form of the report. Write one you find yourself in that form.

## The stop

1. **Tell the person at once**, without waiting for reviews or checks still running. Pass the report on as written,
   with the three [answers](#answers) and which one you recommend. When you hold several reports, send them together.
2. **Dependent work stops.** Work depends on the contract when its result would differ between the readings: a claim, a
   model, a test, code, an acceptance criterion. When you are unsure, it depends. The task's pull request is not
   [ready](merging.md#ready) while the stop is open.
3. **Independent work already under way may continue**: a part already being built or reviewed, with its checks and
   fixes.
4. **Nothing new starts**, not even independent work: no other part of the task, no other issue and no session. This
   holds until the person says to continue.

No other [stop point](SKILL.md#stop-points) holds back new independent work.

## Answers

Offer these three:

- **Say which reading holds.** The dependent work goes on by that reading. The contract's text stays as it is; the pull
  request names it as still to be corrected.
- **Start a requirement session.** The person runs the workflow that writes the contract, and the dependent work waits
  until the changed contract merges. Ask in the same question whether other new work may start meanwhile.
- **Continue without it.** The dependent work is left out. Name what the task then does not deliver, such as an
  acceptance criterion.

The first and the third say to continue. The second does so only when the person also says that other work may start.
Recommend an answer, never a reading or a wording. No answer lets you or a role edit the contract.

## Coordinated runs

- **A lead** reports the stop at once, with the report, to the session that coordinates it. The question reaches the
  person by the route the lead's prompt gives; a lead whose prompt has it ask the person directly does both, and also
  passes on the person's answer.
- **The coordinating session** starts no new issue, not even a ready independent one with a slot free, and parks no lead
  to make room for one. Leads already working on independent issues go on, through their merges, and a parked one may
  resume. It sends the report to each lead whose issue depends on the contract; that lead stops its dependent work and
  does not ask the person again.
- **An epic session that a milestone session started** also reports the stop, and later the answer, to the milestone
  session. The milestone session starts no new issue, and tells each other running epic session to start none until it
  says that the stop has ended.
- The answer [blocks](parallel-delivery.md#questions-that-block-work) every issue the stop keeps from starting.
