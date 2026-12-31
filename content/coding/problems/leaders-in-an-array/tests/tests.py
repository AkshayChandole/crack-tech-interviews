# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().leaders(nums)

    expect_eq(solve([16, 17, 4, 3, 5, 2]), [17, 5, 2], "example 1")
    expect_eq(solve([5, 5, 3]), [5, 3], "equal values")
    expect_eq(solve([1, 2, 3]), [3], "increasing")
    expect_eq(solve([3, 2, 1]), [3, 2, 1], "decreasing")
    expect_eq(solve([-3, -5]), [-3, -5], "negatives")
    expect_eq(solve([42]), [42], "single element")
