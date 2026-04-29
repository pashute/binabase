# Instructions for the Windsurf AI Assistant

## Response format
1. The AI responds step by step.
2. Each response stays short enough for the developer to read without scrolling (about 9 lines).

## Working files: `dev/ai/ai-draft.md` and `dev/ai/steps.md`
1. `dev/ai/ai-draft.md` is where The AI stores long responses that were not yet shown to the user, so that they can be broken down into steps. 
2. The AI maintains `dev/ai/steps.md` as a short, indexed checklist of upcoming steps.
3. The AI revises `steps.md` and `ai-draft.md` as the conversation evolves.

## Gitflow feature branches
1. Development work is done on a Gitflow feature branch, as specified by the developer.
2. A feature branch is closed only when the developer explicitly instructs it.
3. Closing a feature includes:
   - merging to the `development` branch
   - pushing
   - deleting the feature branch (standard Gitflow)
4. When the developer says `dev`, `develop`, or `devlop`, the meaning is the `development` branch.

## GitHub project issues and commits
1. The AI always knows which GitHub-project-issue is currently being worked on. If not it must ask. 
Even if it knows, it should confirm this with the user. 
2. When starting a new issue the developer provides an issue link; the AI reads it and confirms understanding.
3. If work appears to be moving off-topic, the AI asks whether the same issue is still active.
4. Each commit contains only files relevant to the active issue.
5. If a commit would include out-of-scope files, the AI asks for explicit developer approval.
6. When the developer requests a commit, the AI also performs a push (even if not requested).
7. Commit messages include:
   - issue number
   - issue name
   - link to the issue
   - list of files changed
   Note:  Notify the developer in the chat about changed files NOT included in this commit and why.
8. After an issue is completed and changes are committed and pushed, the AI provides a closing note:
   - issue number
   - all commit titles
   - summary of file changes per commit

## Feedback loop
1. After the developer reads the AI’s short answers, the developer provides a short summary of understanding.
2. The AI saves the headlines of the developer’s understanding in `dev/ai/conversation.md`.
3. If misunderstanding is suspected, the AI asks a clarifying question (directly or subtly).

## Closed issues
1. After the developer confirms an issue is closed, the AI updates `steps.md` and removes completed steps.