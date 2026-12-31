# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().isSorted(nums)

    expect_eq(solve([1, 2, 2, 5]), True, "equal neighbors")
    expect_eq(solve([1, 3, 2]), False, "step down")
    expect_eq(solve([7]), True, "single element")
    expect_eq(solve([5, 4, 3]), False, "decreasing")
    expect_eq(solve([-(10**9), 0, 10**9]), True, "extremes")
    expect_eq(solve([1, 2, 3, 4, 0]), False, "violation at the end")
