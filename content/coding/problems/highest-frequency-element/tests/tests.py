# Shared by every Python approach; see scripts/test-solutions.mjs.
import random
from collections import Counter


def reference(nums):
    count = Counter(nums)
    return min(count, key=lambda value: (-count[value], value))


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().mostFrequentElement(nums)

    expect_eq(solve([1, 2, 2, 3, 3, 3]), 3, "example 1")
    expect_eq(solve([4, 4, 5, 5, 6]), 4, "tie picks the smaller value")
    expect_eq(solve([7]), 7, "single element")
    expect_eq(solve([9, 8, 7]), 7, "all distinct")
    expect_eq(solve([-3, -3, 2, 2, -5]), -3, "negative values")
    expect_eq(solve([10_000, -10_000, 10_000]), 10_000, "extremes")

    rng = random.Random(7)  # Fixed seed: the same "random" arrays every run.
    for trial in range(30):
        nums = [rng.randint(-5, 5) for _ in range(1 + rng.randrange(300))]
        expect_eq(solve(nums), reference(nums), f"random array {trial}")
