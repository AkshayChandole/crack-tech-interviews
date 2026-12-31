# Shared by every Python approach; see scripts/test-solutions.mjs.
import random


def reference(nums, k):
    longest = 0
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            if total == k:
                longest = max(longest, j - i + 1)
    return longest


def run(Solution, expect_eq):
    def solve(nums, k):
        return Solution().maxSubArrayLen(nums, k)

    expect_eq(solve([1, -1, 5, -2, 3], 3), 4, "example 1")
    expect_eq(solve([-2, -1, 2, 1], 1), 2, "example 2")
    expect_eq(solve([1, 2, 3], 7), 0, "no subarray")
    expect_eq(solve([0, 0, 0, 0], 0), 4, "all zeros")
    expect_eq(solve([5], 5), 1, "single element")
    expect_eq(solve([3, 1, 2], 6), 3, "whole array")

    rng = random.Random(325)  # Fixed seed: the same "random" arrays every run.
    for trial in range(30):
        nums = [rng.randint(-5, 5) for _ in range(1 + rng.randrange(300))]
        k = rng.randint(-10, 10)
        expect_eq(solve(nums, k), reference(nums, k), f"random array {trial}")
