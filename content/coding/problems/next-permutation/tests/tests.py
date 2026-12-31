# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        Solution().nextPermutation(nums)
        return nums

    expect_eq(solve([1, 2, 3]), [1, 3, 2], "example 1")
    expect_eq(solve([3, 2, 1]), [1, 2, 3], "wraps around")
    expect_eq(solve([1, 1, 5]), [1, 5, 1], "duplicates")
    expect_eq(solve([1, 3, 5, 4, 2]), [1, 4, 2, 3, 5], "worked example")
    expect_eq(solve([1]), [1], "single element")
    expect_eq(solve([2, 2, 0, 4, 3, 1]), [2, 2, 1, 0, 3, 4], "pivot in the middle")
    expect_eq(solve([5, 1, 1]), [1, 1, 5], "last with duplicates")
