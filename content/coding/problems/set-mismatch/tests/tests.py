# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().findErrorNums(nums)

    expect_eq(solve([1, 2, 2, 4]), [2, 3], "example 1")
    expect_eq(solve([3, 1, 3]), [3, 2], "example 2")
    expect_eq(solve([1, 1]), [1, 2], "missing n")
    expect_eq(solve([2, 2]), [2, 1], "missing 1")
    large = [2999 if i == 1500 else i for i in range(1, 3001)]
    expect_eq(solve(large), [2999, 1500], "large input")
