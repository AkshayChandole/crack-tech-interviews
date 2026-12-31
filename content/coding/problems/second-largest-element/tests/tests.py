# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().secondLargest(nums)

    expect_eq(solve([12, 35, 1, 10, 34, 1]), 34, "example 1")
    expect_eq(solve([10, 10, 5]), 5, "duplicate maximum")
    expect_eq(solve([7, 7, 7]), -1, "all equal")
    expect_eq(solve([4]), -1, "single element")
    expect_eq(solve([1, 2]), 1, "increasing pair")
    expect_eq(solve([2, 1]), 1, "decreasing pair")
    expect_eq(solve([0, 10**9, 0]), 0, "zero is a valid answer")
    expect_eq(solve(list(range(100_000))), 99_998, "large input")
