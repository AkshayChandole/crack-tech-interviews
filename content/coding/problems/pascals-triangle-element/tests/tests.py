# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(r, c):
        return Solution().pascalValue(r, c)

    expect_eq(solve(5, 3), 6, "middle of row 5")
    expect_eq(solve(1, 1), 1, "top")
    expect_eq(solve(6, 1), 1, "first column")
    expect_eq(solve(6, 6), 1, "last column")
    expect_eq(solve(7, 3), 15, "row 7")
    expect_eq(solve(30, 15), 77_558_760, "largest entry")
