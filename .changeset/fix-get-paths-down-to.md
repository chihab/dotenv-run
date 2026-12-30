---
"@dotenv-run/core": patch
---

Normalize paths and stop at the filesystem root in `getPathsDownTo` so trailing slashes, relative `cwd`, or non-matching roots on Windows do not walk past `root` or loop indefinitely.
