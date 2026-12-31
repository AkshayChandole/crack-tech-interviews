# Shared by every Python approach; see scripts/test-solutions.mjs.
import random


def reference(nums, k):
    count = 0
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            count += total == k
    return count


def run(Solution, expect_eq):
    def solve(nums, k):
        return Solution().subarraySum(nums, k)

    expect_eq(solve([1, 1, 1], 2), 2, "example 1")
    expect_eq(solve([1, 2, 3], 3), 2, "example 2")
    expect_eq(solve([0, 0, 0], 0), 6, "zeros with k = 0")
    expect_eq(solve([1, -1, 1, -1], 0), 4, "negatives")
    expect_eq(solve([5], 3), 0, "no subarray")
    expect_eq(solve([-1000, 1000, -1000], -1000), 3, "extremes")

    rng = random.Random(560)  # Fixed seed: the same "random" arrays every run.
    for trial in range(30):
        nums = [rng.randint(-5, 5) for _ in range(1 + rng.randrange(300))]
        k = rng.randint(-10, 10)
        expect_eq(solve(nums, k), reference(nums, k), f"random array {trial}")
