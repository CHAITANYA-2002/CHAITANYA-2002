# How changes reach the live profile

| Branch | What it holds |
|:--|:--|
| `main` | The live profile. Whatever is here is what visitors see. |
| `staging` | The next release, for a last look before it goes live. |
| `develop` | Finished work, collected here first. |
| `output` | Stats pictures, redrawn every hour by a job. Never edit it by hand. |

1. Branch from `develop`, with a name that says what it is: `feat/...`, `fix/...`, `docs/...` or `chore/...`.
2. Open a pull request into `develop`. The checks run by themselves.
3. When `develop` is ready, open a pull request into `staging` and look at the page there.
4. When it looks right, open a pull request from `staging` into `main`. Merging it makes it live.

Commit messages follow `type: what changed`, for example `fix: correct the LinkedIn link`.
