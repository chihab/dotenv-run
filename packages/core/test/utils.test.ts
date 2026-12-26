import { it, expect } from "vitest";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { env } from "../src";
import { isSubfolder } from "../src/utils";

it("treats a directory whose name starts with '..' as inside the root", () => {
  expect(isSubfolder("/a/b", "/a/b/..app")).toBe(false);
  expect(isSubfolder("/a/b", "/a/b/c")).toBe(false);
  expect(isSubfolder("/a/b", "/a/c")).toBe(true);
  expect(isSubfolder("/a/b", "/a")).toBe(true);
});

it("loads env files from a cwd whose name starts with '..'", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "dotenv-run-"));
  const cwd = path.join(root, "..app");
  fs.mkdirSync(cwd);
  fs.writeFileSync(path.join(root, ".env"), "DOTDOT_ROOT=root\n");
  fs.writeFileSync(path.join(cwd, ".env"), "DOTDOT_CWD=cwd\n");
  const { raw } = env({
    cwd,
    root,
    environment: "test",
    nodeEnv: false,
    prefix: "^DOTDOT_",
  });
  expect(raw).toEqual({ DOTDOT_CWD: "cwd", DOTDOT_ROOT: "root" });
  fs.rmSync(root, { recursive: true, force: true });
});
