# AGENTS.md

Repo-specific agent guidance starts in [`CLAUDE.md`](./CLAUDE.md). It links to the
editing and source-verification skills, [`docs/architecture.md`](./docs/architecture.md),
and authoritative implementation files such as `src/data/status.ts`.

## Shared skills

General conventions come from the shared skills in [cedmax/agent-skills](https://github.com/cedmax/agent-skills) (private; install with its `install.sh`): `astro-conventions`, `work-with-content`, `style-with-tailwind`, `write-content`, `lint-and-format`, `run-dev-server`, `ship-changes` and `upgrade-dependencies`. This repo's own skills in `.claude/skills/` are more specific and take precedence where they overlap (for example `edit-paradox` for entry prose and `verify-sources` for claims).

### Deliberate exceptions

These differ from the shared conventions on purpose; keep them unless asked:

- `src/data/*.ts` holds vocabularies and logic (chapters, statuses, schemas), which stay as TypeScript modules; the entries themselves are a content collection.
- Fonts use the Fonts API's local provider over the pinned `@fontsource-variable` files, with each family's latin file listed first: `Base.astro` preloads the first `fontData` URL of Archivo and Hanken Grotesk, so keep that order.
- `SITE_INDEXING` and `PREVIEW_UNVERIFIED` are enums in `env.schema`; the deploy workflow sets them.
