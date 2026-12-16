# Kind: operations expectation

A durable contract with the people who run and change a system. The `formal-specs` plugin's `operations-writing`
skill says what one holds.

**Settles**: what operators, on-call and the team shipping a change rely on in the running system: what they must tell
apart, what a deploy or a rollback must preserve, how the system is diagnosed and recovered.

**Treats as fixed**: the accepted requirements it serves.

**Never decides**, and parks for its owner:

- behaviour a user, API client or auditor would have to be told about, including a duty to an auditor or regulator
  that operators carry out: a requirement;
- the signal, alert, dashboard or tool that meets the need: a delivery.

## Default design tree

1. **Who relies on it**: who runs or changes the system, and what they rely on.
2. **Distinctions**: what they must tell apart, and when.
3. **Changes**: what a deploy or a rollback must preserve.
4. **Serves**: which accepted requirements this serves.
5. **Source**: where the obligation comes from.
6. **Verification**: the evidence that will show the expectation holds.

**Next step**: `/formal-specs:write-operations-expectation`.
