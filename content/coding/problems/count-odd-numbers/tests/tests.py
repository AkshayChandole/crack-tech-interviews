# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().countOdd(nums)

    expect_eq(solve([1, 2, 3, 4, 5]), 3, "example 1")
    expect_eq(solve([-3, -2, 0, 7]), 2, "negatives and zero")
    expect_eq(solve([2, 4, 6]), 0, "no odd numbers")
    expect_eq(solve([-1]), 1, "single negative odd")
    expect_eq(solve([-(10**9), 999_999_999, -999_999_999]), 2, "extremes")
