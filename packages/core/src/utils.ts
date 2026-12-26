import * as fs from "fs";
import * as path from "path";

export function isSubfolder(parent: string, child: string) {
  const relative = path.relative(parent, child);
  // Only a real parent-directory segment means `child` is outside `parent`;
  // a directory merely named "..foo" is still inside it.
  return (
    relative === ".." ||
    relative.startsWith(".." + path.sep) ||
    path.isAbsolute(relative)
  );
}

export function getAbsoluteEnvPath(envPath: string, cwd: string) {
  const _envPath = path.isAbsolute(envPath)
    ? envPath
    : path.resolve(cwd, envPath);
  return fs.existsSync(_envPath)
    ? fs.lstatSync(_envPath).isDirectory()
      ? _envPath
      : path.dirname(_envPath)
    : cwd;
}

export function getPathsDownTo(envPath: string, destination: string) {
  let currentPath = destination;
  const paths = [currentPath];
  while (currentPath !== envPath && currentPath !== "/") {
    currentPath = path.dirname(currentPath);
    paths.push(currentPath);
  }
  return paths;
}
