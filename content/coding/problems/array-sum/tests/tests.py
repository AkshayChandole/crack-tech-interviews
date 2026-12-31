# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().arraySum(nums)

    expect_eq(solve([1, 2, 3, 4]), 10, "example 1")
    expect_eq(solve([-5, 5, 7]), 7, "negatives cancel")
    expect_eq(solve([10**9] * 3), 3 * 10**9, "exceeds 32 bits")
    expect_eq(solve([42]), 42, "single element")
    expect_eq(solve([-1, -2, -3]), -6, "all negative")
    expect_eq(solve([-(10**9)] * 100_000), -(10**14), "largest negative total")
