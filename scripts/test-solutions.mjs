// Compiles and tests every coding problem's solution files, so the site never
// shows code that doesn't build or gives wrong answers.
//
//   pnpm test:solutions             all problems
//   pnpm test:solutions two-sum     one problem
//
// Each problem folder (content/coding/problems/<id>/) has solutions/<approach>.cpp
// and .py, plus tests/tests.cpp and tests/tests.py shared by its approaches.
// Needs a C++20 compiler (CXX, default c++) and Python 3.9+ (PYTHON, default python3).

import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, extname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const problemsDir = join(root, "content/coding/problems");
const prelude = join(root, "scripts/solutions/prelude.hpp");
const pythonRunner = join(root, "scripts/solutions/run_python.py");
const cxx = process.env.CXX || "c++";
const python = process.env.PYTHON || "python3";
const timeout = 20_000;

const only = new Set(process.argv.slice(2));
const problems = existsSync(problemsDir)
  ? readdirSync(problemsDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .filter((id) => only.size === 0 || only.has(id))
      .sort()
  : [];

const buildDir = mkdtempSync(join(tmpdir(), "cti-solutions-"));
let failed = 0;
let passed = 0;

function run(label, command, args) {
  const result = spawnSync(command, args, { encoding: "utf8", timeout });
  const ok = result.status === 0;
  const output = [result.stdout, result.stderr].join("").trimEnd();
  if (ok) passed++;
  else failed++;
  console.log(`${ok ? "✓" : "✗"} ${label}`);
  if (!ok || process.env.VERBOSE) {
    if (output) console.log(output);
    if (result.error) console.log(`  ${result.error.message}`);
  }
  return ok;
}

function fail(message) {
  failed++;
  console.log(`✗ ${message}`);
}

for (const id of problems) {
  const dir = join(problemsDir, id);
  const solutionsDir = join(dir, "solutions");
  const files = existsSync(solutionsDir) ? readdirSync(solutionsDir) : [];
  const approaches = (ext) =>
    files
      .filter((file) => extname(file) === ext)
      .map((file) => basename(file, ext));
  const cpp = approaches(".cpp");
  const py = approaches(".py");

  if (cpp.length === 0 && py.length === 0) fail(`${id}: no solution files`);
  for (const approach of cpp.filter((a) => !py.includes(a))) {
    fail(`${id}/${approach}: has C++ but no Python solution`);
  }
  for (const approach of py.filter((a) => !cpp.includes(a))) {
    fail(`${id}/${approach}: has Python but no C++ solution`);
  }

  const cppTests = join(dir, "tests/tests.cpp");
  const pyTests = join(dir, "tests/tests.py");
  if (cpp.length > 0 && !existsSync(cppTests))
    fail(`${id}: missing tests/tests.cpp`);
  if (py.length > 0 && !existsSync(pyTests))
    fail(`${id}: missing tests/tests.py`);

  for (const approach of cpp) {
    if (!existsSync(cppTests)) break;
    const binary = join(buildDir, `${id}-${approach}`);
    const compiled = run(`${id}/${approach}.cpp compiles`, cxx, [
      "-std=c++20",
      "-Wall",
      "-Wextra",
      "-Werror",
      "-O1",
      "-include",
      prelude,
      "-include",
      join(solutionsDir, `${approach}.cpp`),
      cppTests,
      "-o",
      binary,
    ]);
    if (compiled) run(`${id}/${approach}.cpp passes tests`, binary, []);
  }

  for (const approach of py) {
    if (!existsSync(pyTests)) break;
    run(`${id}/${approach}.py passes tests`, python, [
      "-I",
      pythonRunner,
      pyTests,
      join(solutionsDir, `${approach}.py`),
    ]);
  }
}

rmSync(buildDir, { recursive: true, force: true });

if (only.size > 0) {
  for (const id of only) {
    if (!problems.includes(id)) fail(`${id}: no such problem`);
  }
}
console.log(
  `\n${passed} passed, ${failed} failed (${problems.length} problems)`,
);
process.exit(failed > 0 ? 1 : 0);
