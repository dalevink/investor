---
name: review-1-agent-rule
description: Review all uncommitted changes with one read-only subagent, fix the findings worth fixing, then give a final review and commit message.
disable-model-invocation: true
---

Ported from the Quotient app's `review-1-agent-rule`.

Step 1. Ask a subagent (Agent tool, `model: "opus"`, general-purpose):
Review ALL changes: staged, unstaged and untracked as one (`git status`, `git diff HEAD`, read untracked files).
Look at: code quality and consistency, bugs/edge cases, docs/comments, testing.
Readonly, no edits.
Reply with:
- ⚠️ Findings: summary, cited code (```startLine:endLine:filepath), potential fix. Tag severity major/minor.
- ✅ Strengths
- ❌ Missing tests (only if relevant, summary only)
- Safe to commit? recommendation
- Draft commit message in a markdown code block (bullets major-to-minor if useful)

Step 2. Go through the findings one at a time: decide agree / worth it, then fix (follow AGENTS.md trail comments). Note each as fixed or skipped + one-line reason.

Step 3. If nothing changed, go to Step 4. Else resume the same subagent (SendMessage to its id): "See my changes? Are the remaining things major?" Back to Step 2. Max 3 rounds.

Step 4. Of all changes, now that we know the destination, where sensible, consolidate memory and comment trails from the journey.

Step 5. Final review in Step 1 format, plus skipped findings, and a commit message that reflects the fixes. Don't commit unless asked.
