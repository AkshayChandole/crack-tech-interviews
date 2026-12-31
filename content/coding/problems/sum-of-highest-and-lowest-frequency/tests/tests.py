# Shared by every Python approach; see scripts/test-solutions.mjs.
import random
from collections import Counter


def reference(nums):
    counts = Counter(nums).values()
    return max(counts) + min(counts)


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().sumHighestAndLowestFrequency(nums)

    expect_eq(solve([1, 2, 2, 3, 3, 3]), 4, "example 1")
    expect_eq(solve([5, 5, 5, 5]), 8, "one distinct value")
    expect_eq(solve([7]), 2, "single element")
    expect_eq(solve([1, 2, 3, 4]), 2, "all distinct")
    expect_eq(solve([-10_000, 10_000, 10_000]), 3, "extremes")

    rng = random.Random(23)  # Fixed seed: the same "random" arrays every run.
    for trial in range(30):
        nums = [rng.randint(-7, 7) for _ in range(1 + rng.randrange(300))]
        expect_eq(solve(nums), reference(nums), f"random array {trial}")
