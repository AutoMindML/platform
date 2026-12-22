# AGENTS Instructions

These rules apply to the whole repo.

## Ownership

- This app signs users in and creates their sessions. The AutoMind API checks the session of the `X-User-Id` member.
- AutoMind Core owns the database schema, in its `api/create-db/`. `prisma/schema.prisma` and `prisma/views/` only describe it.
- This app reads the database views directly, and it renames items there. The AutoMind API does all other work on datasets, projects, models and apps.

## Secrets

- Never read or print database logins, OAuth client secrets, `NEXTAUTH_SECRET`, API keys of apps, session tokens, or the values in a `.env` file.
- Keep them out of Git, command arguments, logs and error messages.
- Use synthetic values in tests and fixtures.

## Live operations

- Ask the user before you connect to SQL Server, a sign-in provider or the AutoMind API.
- Ask the user before `pnpm run db-push` or `pnpm run db-pull`. `db-push` changes the shared database, and `db-pull` overwrites `prisma/schema.prisma`.

## Access control

- Use `protectedProcedure` for each new tRPC procedure. Ask the user before you use `publicProcedure`, because any visitor can call such a procedure over HTTP.
- Limit each database query to the ID of the signed-in user. `prismaAdmin` can read and change the data of all users.
- Call the AutoMind API only from server code. Take `X-User-Id` from the session, never from the input, because the API trusts this header.

## Shared contracts

- When you add an environment variable, change the schema and `runtimeEnv` in `src/env.mjs`, `.env.example` and the table in `README.md` together.
- Before you change `src/server/api/schemas/automl.ts`, compare it with these files of AutoMind Core. Both sides must agree on the names and the values:
  - `automind/src/automind/models/preprocessing.py`
  - `api/src/automind_api/app/models/applier.py`

## Sources

- Write a doc comment for each exported symbol. `pnpm run docs` fails without it.
- Keep the line endings of each file. About half of the source files contain CRLF, and a conversion hides the real change in the diff.
- Create the store of a page with `createZustandStore`. The server shares a store at module level between the requests of different users.

## Git

- Write commits in [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) format.
- Start the type, the scope and the description in lowercase. Keep the case of code identifiers and proper nouns.
- For a non-trivial change, write a commit body that explains why.
- Mark a breaking change with `!` and a `BREAKING CHANGE:` footer.
- Author commits as the user alone. Add no agent trailers or links, such as `Co-Authored-By` or a session URL.
- Commit as the plan progresses.
- Before you push, squash related commits into one commit to keep the history clean.
- Push only after the user approves that push. A push is public and starts pipelines.

## Tests

- Add a test to the repo only when it guards behavior that no existing test covers.
- The test must fail when that behavior breaks. Weigh this before you add each test. A test that cannot fail hides the break that it claims to guard.
- Run throwaway tests freely to check your work.
- Keep throwaway tests out of the repo unless they meet the bar above.

## Validation

- Code change: run `pnpm run lint`, `pnpm run docs` and `pnpm run build`. The build needs a value for each variable of `src/env.mjs`, so use synthetic values. Lint reports known warnings, so compare its result with the result before your change.
- Change to a procedure or its access: also start the built app with synthetic values. Call the procedure without a session, and check that it answers `UNAUTHORIZED`.
- Change to the packages: also run `pnpm audit --prod`, and run all commands of the `Install` section from a new clone.
- Docs change: run each changed command, check each changed link and run `git diff --check`.
- Report each check that you did not run and each missing prerequisite.

## Docs

- Keep each doc concise and plain. Each sentence must carry information.
- Write only standing rules in `AGENTS.md`. A standing rule changes how an agent does later, unrelated tasks.
- Record a fact about one place or one failure at its source: a code comment, a test, a commit body, an ADR or an issue.
- Give the reason of a rule in the same list item, when an agent cannot derive it. The reason decides the cases that the rule does not name.
- Write English docs in US English, to the [ASD-STE100](https://www.asd-ste100.org/) writing rules:
  - Give one instruction in each sentence.
  - Write instructions in the imperative and in the active voice.
  - Use one word for one meaning, and one meaning for one word.
  - An instruction has 20 words or fewer. A description has 25 words or fewer.
- Review each sentence over these limits. Split it if it holds more than one instruction or fact.
- Use a numbered list for three or more instructions in a fixed order, also across sentences.
- Write a set of full-sentence items, or of more than five items, as a bullet list. Otherwise, the set can stay in one sentence, even when the sentence is over the limits.
- Write a non-English doc in two passes:
  1. Write an English draft to these rules.
  2. Translate the draft:
     1. Keep its sentence boundaries and one term for each concept.
     2. Keep commands, paths and code unchanged.
     3. Use the natural word order of the target language.
