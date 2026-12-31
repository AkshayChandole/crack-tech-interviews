# Shared by every Python approach; see scripts/test-solutions.mjs.
import random


def reference(nums, k):
    count = 0
    for i in range(len(nums)):
        x = 0
        for j in range(i, len(nums)):
            x ^= nums[j]
            count += x == k
    return count


def run(Solution, expect_eq):
    def solve(nums, k):
        return Solution().subarraysWithXorK(nums, k)

    expect_eq(solve([4, 2, 2, 6, 4], 6), 4, "example 1")
    expect_eq(solve([5, 6, 7, 8, 9], 5), 2, "example 2")
    expect_eq(solve([0, 0, 0], 0), 6, "zeros with k = 0")
    expect_eq(solve([1], 2), 0, "no subarray")
    expect_eq(solve([10**9, 10**9], 0), 1, "extremes")

    rng = random.Random(42)  # Fixed seed: the same "random" arrays every run.
    for trial in range(30):
        nums = [rng.randrange(16) for _ in range(1 + rng.randrange(300))]
        k = rng.randrange(16)
        expect_eq(solve(nums, k), reference(nums, k), f"random array {trial}")
