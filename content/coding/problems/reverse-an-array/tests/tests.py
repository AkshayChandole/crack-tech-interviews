# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        Solution().reverseArray(nums)
        return nums

    expect_eq(solve([1, 2, 3, 4, 5]), [5, 4, 3, 2, 1], "odd length")
    expect_eq(solve([10, 20]), [20, 10], "even length")
    expect_eq(solve([7]), [7], "single element")
    expect_eq(solve([3, 3, 1]), [1, 3, 3], "duplicates")
    expect_eq(solve(list(range(100_000))), list(range(99_999, -1, -1)), "large input")
