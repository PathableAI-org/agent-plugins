# Sources

Sources is an optional section. It holds only links a reader needs: an architecture decision record, a regulation, or
further reading. Leave it out when there is none.

## What it holds

- Each entry is a link with a label that names the document and, where useful, its section.
- A requirement classified Regulatory links its regulation. Naming the regulation (for example HIPAA, FERPA or WIOA)
  with a link to it is enough; don't demand section citations or legal interpretation.
- Link repository documents with relative links and external documents with full URLs.
- If a linked document can't be reached, keep the link and say what limits access.

## What it never holds

- The history of a decision: who decided, when, what was weighed or what changed. That stays in Git, issues and pull
  requests.
- Why the obligation exists. That is the Rationale, which also tells apart a direct regulatory duty, a product decision
  informed by a regulation and a client practice.
- An obligation, a condition or an exception. No obligation, or exception to one, appears only in Sources or only in a
  shared context document the requirement links to; the Description and the acceptance criteria state the whole
  contract.

Never invent legal authority, a source, an approval or an attribution.

## Confidentiality

Public files, and issue and pull request titles and bodies, never name a specific client or partner. That covers names,
abbreviations, identifying filenames, link labels, URLs, examples and quotations. Use a generic description, such as "a
source provider" or "a client-supplied form", and keep the title, section, date and limits that don't identify them.
Keep identifying references outside the public repository and say that access is limited. Don't invent sanitised
URLs. Keep credentials and sensitive client data out of requirements entirely.
