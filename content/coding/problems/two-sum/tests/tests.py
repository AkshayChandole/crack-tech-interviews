# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums, target):
        return sorted(Solution().twoSum(nums, target))  # Any order is accepted.

    expect_eq(solve([2, 7, 11, 15], 9), [0, 1], "example 1")
    expect_eq(solve([3, 2, 4], 6), [1, 2], "example 2")
    expect_eq(solve([3, 3], 6), [0, 1], "duplicate values")
    expect_eq(solve([-3, 4, 3, 90], 0), [0, 2], "negative numbers")
    expect_eq(solve([0, 4, 3, 0], 0), [0, 3], "zeros")
    expect_eq(solve([10**9, 7, -999_999_995], 5), [0, 2], "extreme values")
    expect_eq(solve(list(range(2000)), 3997), [1998, 1999], "answer at the end")
