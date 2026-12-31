# Shared by every Python approach; see scripts/test-solutions.mjs.
import random
from collections import Counter


def reference(nums):
    count = Counter(nums)
    counts = sorted(set(count.values()), reverse=True)
    if len(counts) < 2:
        return -1
    return min(value for value, c in count.items() if c == counts[1])


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().secondMostFrequentElement(nums)

    expect_eq(solve([1, 2, 2, 3, 3, 3]), 2, "example 1")
    expect_eq(solve([4, 4, 5, 5, 6]), 6, "tie for first is not second")
    expect_eq(solve([1, 2, 3]), -1, "all counts equal")
    expect_eq(solve([5]), -1, "single element")
    expect_eq(solve([9, 9, 9, 8, 7, 7, 1, 1]), 1, "tie for second picks the smaller value")
    expect_eq(solve([0, 0, 10_000]), 10_000, "extremes")

    rng = random.Random(17)  # Fixed seed: the same "random" arrays every run.
    for trial in range(30):
        nums = [rng.randrange(12) for _ in range(1 + rng.randrange(300))]
        expect_eq(solve(nums), reference(nums), f"random array {trial}")
