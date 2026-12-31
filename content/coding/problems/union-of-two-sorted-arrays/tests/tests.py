# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(a, b):
        return Solution().sortedUnion(a, b)

    expect_eq(solve([1, 2, 3, 4, 5], [1, 2, 3, 6, 7]), [1, 2, 3, 4, 5, 6, 7], "example 1")
    expect_eq(solve([2, 2, 3, 4, 5], [1, 1, 2, 3, 4]), [1, 2, 3, 4, 5], "duplicates")
    expect_eq(solve([1, 1, 1], [5, 6]), [1, 5, 6], "no overlap")
    expect_eq(solve([3], [3]), [3], "identical")
    expect_eq(solve([-(10**9), 0], [0, 10**9]), [-(10**9), 0, 10**9], "extremes")
    expect_eq(solve([7, 8, 9], [1, 1, 2]), [1, 2, 7, 8, 9], "leftovers from the first array")
