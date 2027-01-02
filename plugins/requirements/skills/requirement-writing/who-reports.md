# Who reports what about a requirement

Read before you report on a requirement, to leave out what another pass reports. Shared by the `requirement-writing`,
`write-requirement` and `reviewer-request` skills and the `requirements-reviewer` and `terms-reviewer` agents.

`write-requirement` reviews a requirement in passes. The table gives each kind of finding to one of them. Every other
pass leaves it out, also where that pass does not run. A kind with no row belongs to Contract when the [review
checklist](review-checklist.md) asks for it, and to nobody otherwise.

| Finding | Pass |
| --- | --- |
| A gap, a conflict, or a scope, condition or failure outcome that is missing or unsettled | Contract |
| A statement that nobody would have to be told about, or that states a mechanism | Contract |
| An obligation, condition, exception, definition or limit in the Description, a copy of one in a criterion included | Contract |
| Two readings that change an outcome, in a sentence of a requirement that the change adds or rewords | Contract |
| Two readings in a glossary definition, or in an unchanged sentence because the change redefines its term | Terms |
| Two readings that a term causes in any sentence, when the request has a `subject` | Terms |
| An idea that several sentences describe and that has no name | Terms |
| Two names for one idea | Terms |
| A word used against its definition, in a sentence with one reading | Terms |
| A term in the wrong home: one that only one requirement uses in the glossary, or one that several use under Definitions | Terms |
| A name that is used once or never | Terms |
| A sentence that is not in the form its kind takes, or that fails a check of `rule-writing` and has one reading | Normalize |
| A rule stated twice in the criteria or the definitions | Shorten |
| A qualifier that changes no outcome | Shorten |
| A detail that belongs in a spec, inside a sentence that promises the same without it | Shorten |
| A sentence that has to be read twice and has one reading | Shorten |
| A promise that the editor's changes altered or lost | Read back |
