import { it, expect } from "vitest";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { env } from "../src";
import { isSubfolder, getPathsDownTo } from "../src/utils";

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

it("stops at root when envPath or destination has a trailing separator", () => {
  const root = path.resolve(os.tmpdir(), "dotenv-run-trail-root");
  const cwd = path.join(root, "app");
  expect(getPathsDownTo(root + path.sep, cwd)).toEqual([cwd, root]);
  expect(getPathsDownTo(root, cwd + path.sep)).toEqual([cwd, root]);
});

it("handles a relative destination path without looping", () => {
  const cwd = process.cwd();
  const parent = path.dirname(cwd);
  expect(getPathsDownTo(parent, ".")).toEqual([cwd, parent]);
});

it("terminates at the filesystem root when envPath is not an ancestor", () => {
  const root = path.resolve(os.tmpdir(), "dotenv-run-root-a");
  const other = path.resolve(os.tmpdir(), "dotenv-run-root-b");
  const paths = getPathsDownTo(other, root);
  expect(paths[0]).toBe(root);
  expect(paths[paths.length - 1]).toBe(path.parse(root).root);
});

it("loads only env files inside root when root has a trailing separator", () => {
  const parent = fs.mkdtempSync(path.join(os.tmpdir(), "dotenv-run-trail-"));
  const root = path.join(parent, "root");
  const cwd = path.join(root, "app");
  try {
    fs.mkdirSync(cwd, { recursive: true });
    fs.writeFileSync(path.join(parent, ".env"), "OUTSIDE_TRAIL=leak\n");
    fs.writeFileSync(path.join(root, ".env"), "TRAIL_ROOT=root\n");
    fs.writeFileSync(path.join(cwd, ".env"), "TRAIL_CWD=cwd\n");
    const { raw } = env({
      cwd,
      root: root + path.sep,
      environment: "test",
      nodeEnv: false,
      prefix: "^(TRAIL_|OUTSIDE_)",
    });
    expect(raw).toEqual({ TRAIL_CWD: "cwd", TRAIL_ROOT: "root" });
  } finally {
    delete process.env.OUTSIDE_TRAIL;
    delete process.env.TRAIL_ROOT;
    delete process.env.TRAIL_CWD;
    fs.rmSync(parent, { recursive: true, force: true });
  }
});
