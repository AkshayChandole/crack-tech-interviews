# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        Solution().sortColors(nums)
        return nums

    expect_eq(solve([2, 0, 2, 1, 1, 0]), [0, 0, 1, 1, 2, 2], "example 1")
    expect_eq(solve([2, 0, 1]), [0, 1, 2], "example 2")
    expect_eq(solve([1]), [1], "single element")
    expect_eq(solve([2, 2, 2]), [2, 2, 2], "all twos")
    expect_eq(solve([2, 1, 0, 2, 1, 0]), [0, 0, 1, 1, 2, 2], "reversed")
    expect_eq(solve([1, 2, 0]), [0, 1, 2], "2 then 0 swapped into mid")
