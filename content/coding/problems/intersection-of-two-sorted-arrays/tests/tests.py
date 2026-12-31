# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(a, b):
        return Solution().sortedIntersection(a, b)

    expect_eq(solve([1, 2, 2, 3, 3, 4], [2, 2, 3, 5]), [2, 2, 3], "example 1")
    expect_eq(solve([1, 2, 3], [4, 5]), [], "no overlap")
    expect_eq(solve([5, 5, 5], [5]), [5], "smaller count wins")
    expect_eq(solve([-3, 0, 7], [-3, 7]), [-3, 7], "negatives")
    evens = list(range(0, 4000, 2))
    expect_eq(solve(list(range(4000)), evens), evens, "large input")
