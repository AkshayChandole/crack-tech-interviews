"""Runs a coding problem's tests.py against one Python solution file.

Usage: python3 -I run_python.py <tests.py> <solution.py>

tests.py defines run(Solution, expect_eq); expect_eq(actual, expected, label)
records a failed check instead of stopping, so one run reports every failure.
Called by scripts/test-solutions.mjs.
"""

import importlib.util
import sys


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


checks = 0
failures = 0


def expect_eq(actual, expected, label):
    global checks, failures
    checks += 1
    if actual != expected:
        failures += 1
        print(f"  ✗ {label}: expected {expected!r}, got {actual!r}", file=sys.stderr)


def main():
    tests_path, solution_path = sys.argv[1], sys.argv[2]
    solution = load("solution", solution_path)
    tests = load("tests", tests_path)
    tests.run(solution.Solution, expect_eq)
    print(f"  {checks - failures}/{checks} checks passed")
    return 0 if failures == 0 and checks > 0 else 1


if __name__ == "__main__":
    sys.exit(main())
