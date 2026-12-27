# Standing decisions

The `orchestrate` and `orchestrate-epic` skills share this file. Read it when you run an epic session, or when you lead
an issue that is an epic's child.

A **standing decision** is a person's answer that they say also covers other children of the epic. A merge approval is
never one: it covers one head SHA. The epic session keeps each as a **record**, a comment on the epic:

- **Reach.** When another open child could meet the same question, the epic session asks, as part of the question,
  whether the answer covers this issue only or every child that meets it. No session widens the reach the person
  states; an answer that states none covers this issue only.
- **Writing.** Only the epic session writes records, each a new comment whose first line is `Standing decision`, posted
  before it passes the answer to any lead. It never edits one: a changed answer is a new record that links the one it
  replaces, and the newest applies.
- **Content.** A record holds the question, the person's answer word for word, the children it covers, the issue where
  it came up, a link to the session where the person answered, and any criterion whose wording it replaces. A generic
  description replaces text that must not be on GitHub, such as a client name, and the record says so. When the answer
  states a rule that outlives the epic, the record says the rule belongs in an owning document.
- **Reading.** Sessions use only records posted by the GitHub account the epic session posts as.
- **Leads.** A lead reads the records when it starts and again before it sends a question or an approval request. It
  applies one that covers the question without asking, and cites it as
  [pull-request.md](pull-request.md#evidence-section) says. When a record it applied has since been replaced, it applies
  the newest one before it sends the request. When coverage is unclear, it sends the question. It sends an answer the
  person gives it directly to the epic session, word for word.
- **Epic session.** It reads the records before it puts a question to the person. When one covers the question, it
  answers the lead with a link to it. When coverage is unclear, it asks the person and quotes the record. When the same
  question already waits for an answer, it adds the second child to that question instead of asking twice.
- **Issue wording.** A record wins over the wording of the issues it covers. No session edits an issue because of it.
