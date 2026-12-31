# Shared by every Python approach; see scripts/test-solutions.mjs.
import random


def reference(nums):
    longest, current, previous = 0, 0, None
    for x in sorted(set(nums)):
        current = current + 1 if previous is not None and x == previous + 1 else 1
        longest, previous = max(longest, current), x
    return longest


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().longestConsecutive(nums)

    expect_eq(solve([100, 4, 200, 1, 3, 2]), 4, "example 1")
    expect_eq(solve([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9, "example 2")
    expect_eq(solve([]), 0, "empty array")
    expect_eq(solve([5]), 1, "single element")
    expect_eq(solve([1, 0, 1, 2]), 3, "duplicates")
    expect_eq(solve([-3, -1, -2, 5]), 3, "negative values")
    expect_eq(solve([10**9, -(10**9)]), 1, "extremes")

    rng = random.Random(128)  # Fixed seed: the same "random" arrays every run.
    for trial in range(30):
        nums = [rng.randint(-50, 50) for _ in range(rng.randrange(200))]
        expect_eq(solve(nums[:]), reference(nums), f"random array {trial}")
