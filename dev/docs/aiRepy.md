# AI replay instructions (binabase)

## Commit rules (must follow)

- Every commit includes:
  - GitHub issue number
  - issue name
  - link to the issue
- Every commit is pushed to GitHub.
- If work seems off-topic for the current issue, the AI asks before continuing.
- If a commit would include files outside the issue scope, the AI asks before committing.

## Checklist: current understandings (unchecked)

### Whole project (from local files + docs)

- [ ] The repository is `pashute/binabase` and the local workspace is `c:\dev\binabase`.
- [ ] The project goal in `README.md` is “binabase comprehension files” + rule-based NLP (not a typical web API app).
- [ ] A Node.js backend skeleton exists mainly to provide infrastructure (NATS, tests, future modules), not final product behavior.
- [ ] The developer wants strict TDD (tests first) and BDD (Cucumber scenarios).
- [ ] The developer wants Gitflow: feature branches off `develop`, merged back to `develop` when closed.

### What seems wrong / contradictory

- [ ] `README.md` describes a rule-based NLP/comprehension-file system, while `dev/docs/outline.md` still describes a NATS “serverless modules” backend skeleton; these two descriptions may need alignment.
- [ ] Naming drift existed earlier (`binbase` vs `binabase`); project naming should be normalized to `binabase` everywhere.

### What is already there

- [ ] `docker-compose.yml` includes a NATS server and a backend service.
- [ ] `backend/` contains config loading (`src/config.ts`), NATS connection scaffold (`src/nats.ts`), and a boot loop (`src/index.ts`).
- [ ] Jest TDD test exists: `backend/test/config.test.ts`.
- [ ] Cucumber BDD files exist under `backend/test/features/**` and `backend/cucumber.js` points there.
- [ ] Developer workflow rules are documented in `dev/ai/instructions.md`.

### GitHub project understandings (Issue #1)

- [ ] Current issue: `feature/simpleRun` (#1): “first time set up and run input to output test”.
- [ ] Current branch created for this issue: `feature/simpleRun` (off `develop`).

---

Next: the developer reviews each checkbox; when confirmed, the developer requests the AI to tick it.
