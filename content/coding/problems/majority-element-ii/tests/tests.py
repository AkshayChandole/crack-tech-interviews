# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return sorted(Solution().majorityElement(nums))  # Any order is accepted.

    expect_eq(solve([3, 2, 3]), [3], "example 1")
    expect_eq(solve([1, 2]), [1, 2], "every value qualifies")
    expect_eq(solve([1, 1, 1, 3, 3, 2, 2, 2]), [1, 2], "two winners")
    expect_eq(solve([1, 2, 3]), [], "no winner")
    expect_eq(solve([5]), [5], "single element")
    expect_eq(solve([0, 0, 0]), [0], "zero value")
    expect_eq(solve([2, 2, 1, 3]), [2], "one winner of four")
    expect_eq(solve([4, 1, 2, 3, 4, 4, 3, 2, 1, 4]), [4], "winner scattered")
