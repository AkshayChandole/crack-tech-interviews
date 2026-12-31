# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums, target):
        return Solution().linearSearch(nums, target)

    expect_eq(solve([4, 7, 1, 7], 7), 1, "first of two")
    expect_eq(solve([4, 7, 1], 5), -1, "missing")
    expect_eq(solve([9], 9), 0, "single match")
    expect_eq(solve([1, 2, 3], 3), 2, "last element")
    expect_eq(solve([-(10**9), 10**9], -(10**9)), 0, "extremes")
