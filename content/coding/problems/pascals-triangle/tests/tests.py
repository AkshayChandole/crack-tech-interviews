# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(num_rows):
        return Solution().generate(num_rows)

    expect_eq(
        solve(5),
        [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]],
        "five rows",
    )
    expect_eq(solve(1), [[1]], "one row")
    expect_eq(solve(2), [[1], [1, 1]], "two rows")
    thirty = solve(30)
    expect_eq(len(thirty), 30, "thirty rows")
    expect_eq(thirty[29][14], 77_558_760, "largest entry")
