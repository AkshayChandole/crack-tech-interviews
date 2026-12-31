# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().reversePairs(nums)

    expect_eq(solve([1, 3, 2, 3, 1]), 2, "example 1")
    expect_eq(solve([2, 4, 3, 5, 1]), 3, "example 2")
    expect_eq(solve([5]), 0, "single element")
    expect_eq(solve([-5, -5]), 1, "negatives")
    big, small = 2**31 - 1, -(2**31)
    expect_eq(solve([big, big, big]), 0, "no overflow")
    expect_eq(solve([big, small]), 1, "extreme pair")
    # 2999, ..., 0: pairs (a, b) with a before b need a > 2b.
    expected = sum(1 for a in range(3000) for b in range(a) if a > 2 * b)
    expect_eq(solve(list(range(2999, -1, -1))), expected, "large reversed")
