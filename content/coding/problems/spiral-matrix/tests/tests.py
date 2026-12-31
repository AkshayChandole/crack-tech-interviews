# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(matrix):
        return Solution().spiralOrder(matrix)

    expect_eq(solve([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [1, 2, 3, 6, 9, 8, 7, 4, 5], "square")
    expect_eq(
        solve([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]),
        [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7],
        "wide",
    )
    expect_eq(solve([[1, 2], [3, 4], [5, 6], [7, 8]]), [1, 2, 4, 6, 8, 7, 5, 3], "tall")
    expect_eq(solve([[1, 2, 3]]), [1, 2, 3], "single row")
    expect_eq(solve([[1], [2], [3]]), [1, 2, 3], "single column")
    expect_eq(solve([[7]]), [7], "single cell")
