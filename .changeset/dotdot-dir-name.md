---
"@dotenv-run/core": patch
---

Fix `root` handling when the working directory name starts with `..` (e.g. `..app`), which skipped its env files.
