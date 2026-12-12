# Research Library site: instructions for a coding agent

## Set up

- **What this is.** The website of the CalCompute Research Library, live at https://research.californiacompute.org for anyone, with no sign-in. Most people need only that, and no clone.
- **Its pair.** The site has no content of its own. It reads the library, `https://github.com/CalCompute/library-wiki.git`, cloned beside this folder as `library-wiki/` (the default name). `WIKI_DIR` names any other folder. Without it, every command stops with an error that gives the clone command. The library's `AGENTS.md`, Set up, says what the library is and how to ask it questions.
- **To see the site on this computer:** pull both repos, then follow README.md, Run it. Node 22 (`.node-version`); macOS, Linux or WSL. Pull both again before `npm test`: it checks the library's files too.
- **What a clone cannot do.** The posts the forms store and the deploy are the maintainers'. A push to `main` rebuilds the live site. Do not push or deploy.
- **Input.** A source, a correction or a question goes through the site's Suggest or correct form, which every page offers. Open no pull request and no issue.

## Rules

- The site reads the library and never writes to it. Every content change happens in the library, by its `AGENTS.md`.
- The Compute Governance Explorer at `/explorer/` is part of this site (`src/explorer/`) and needs nothing more.
