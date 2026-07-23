# Workflow: Build a feature

1. **Restate** the feature in one or two sentences. If it's ambiguous, ask ONE question.
2. **Plan** — bullet list: files you'll touch, what each does. Show it, don't wait for approval
   unless the plan hits an "ask first" item in CLAUDE.md.
3. **Build** on a branch: `feature/<short-name>`.
4. **Test** — run it locally, click through the actual flow, confirm it works.
5. **Report**:
   - what changed, file by file, one line each
   - how the owner checks it worked (exact steps)
   - what's unfinished or known-broken
6. Commit to the branch. Do NOT merge to `main` — ask.
