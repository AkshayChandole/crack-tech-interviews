# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        Solution().moveZeroes(nums)
        return nums

    expect_eq(solve([0, 1, 0, 3, 12]), [1, 3, 12, 0, 0], "example 1")
    expect_eq(solve([0]), [0], "single zero")
    expect_eq(solve([1, 2, 3]), [1, 2, 3], "no zeros")
    expect_eq(solve([0, 0, 1]), [1, 0, 0], "zeros first")
    expect_eq(
        solve([-1, 0, -(2**31), 0, 2**31 - 1]),
        [-1, -(2**31), 2**31 - 1, 0, 0],
        "negatives keep order",
    )
