# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(row_index):
        return Solution().getRow(row_index)

    expect_eq(solve(3), [1, 3, 3, 1], "row 3")
    expect_eq(solve(0), [1], "row 0")
    expect_eq(solve(1), [1, 1], "row 1")
    expect_eq(solve(4), [1, 4, 6, 4, 1], "row 4")
    last = solve(33)
    expect_eq(len(last), 34, "row 33 length")
    expect_eq(last[16], 1_166_803_110, "row 33 middle")
    expect_eq(last[33], 1, "row 33 end")
