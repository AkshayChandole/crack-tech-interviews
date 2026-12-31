# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().maxSubArray(nums)

    expect_eq(solve([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6, "example 1")
    expect_eq(solve([5, 4, -1, 7, 8]), 23, "whole array")
    expect_eq(solve([-3, -1, -2]), -1, "all negative")
    expect_eq(solve([1]), 1, "single element")
    expect_eq(solve([-10_000]), -10_000, "single negative")
    expect_eq(solve([2, -1, 2, -1, 2]), 4, "dips worth keeping")
    expect_eq(solve([10_000] * 3000), 30_000_000, "large input")
