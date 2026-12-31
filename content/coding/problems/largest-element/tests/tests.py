# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().largestElement(nums)

    expect_eq(solve([3, 9, 2, 9, 5]), 9, "repeated maximum")
    expect_eq(solve([-8, -3, -12]), -3, "all negative")
    expect_eq(solve([4]), 4, "single element")
    expect_eq(solve([10**9, -(10**9)]), 10**9, "maximum first")
    expect_eq(solve(list(range(-50_000, 50_000))), 49_999, "maximum last")
