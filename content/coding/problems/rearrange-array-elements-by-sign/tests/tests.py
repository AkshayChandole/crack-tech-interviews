# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().rearrangeArray(nums)

    expect_eq(solve([3, 1, -2, -5, 2, -4]), [3, -2, 1, -5, 2, -4], "example 1")
    expect_eq(solve([-1, 1]), [1, -1], "negative first")
    expect_eq(solve([-3, -2, -1, 1, 2, 3]), [1, -3, 2, -2, 3, -1], "grouped by sign")
    expect_eq(solve([100_000, -100_000]), [100_000, -100_000], "extremes")
