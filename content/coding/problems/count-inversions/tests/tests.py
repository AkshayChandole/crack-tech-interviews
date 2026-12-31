# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().countInversions(nums)

    expect_eq(solve([2, 4, 1, 3, 5]), 3, "example 1")
    expect_eq(solve([5, 4, 3, 2, 1]), 10, "reversed")
    expect_eq(solve([1, 1, 1]), 0, "equal values")
    expect_eq(solve([1, 2, 3]), 0, "sorted")
    expect_eq(solve([7]), 0, "single element")
    expect_eq(solve([3, -1, 2, -1]), 4, "negatives and duplicates")
    expect_eq(solve(list(range(2999, -1, -1))), 4_498_500, "large reversed")
