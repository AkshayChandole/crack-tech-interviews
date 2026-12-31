# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().missingNumber(nums)

    expect_eq(solve([3, 0, 1]), 2, "example 1")
    expect_eq(solve([0, 1]), 2, "missing n")
    expect_eq(solve([9, 6, 4, 2, 3, 5, 7, 0, 1]), 8, "example 3")
    expect_eq(solve([1]), 0, "missing zero")
    expect_eq(solve([0]), 1, "single zero")
    large = [i for i in range(3000, -1, -1) if i != 1234]
    expect_eq(solve(large), 1234, "large input")
