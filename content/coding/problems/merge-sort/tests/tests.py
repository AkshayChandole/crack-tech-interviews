# Shared by every Python approach; see scripts/test-solutions.mjs.
import random


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().sortArray(nums)

    expect_eq(solve([5, 2, 3, 1]), [1, 2, 3, 5], "example 1")
    expect_eq(solve([5, 1, 1, 2, 0, 0]), [0, 0, 1, 1, 2, 5], "duplicates")
    expect_eq(solve([7]), [7], "single element")
    expect_eq(solve([-50_000, 50_000, 0]), [-50_000, 0, 50_000], "extremes")

    rng = random.Random(912)  # Fixed seed: the same "random" arrays every run.
    for trial in range(30):
        nums = [rng.randint(-50_000, 50_000) for _ in range(1 + rng.randrange(300))]
        expect_eq(solve(nums[:]), sorted(nums), f"random array {trial}")
    expect_eq(solve(list(range(1999, -1, -1))), list(range(2000)), "large reversed")
