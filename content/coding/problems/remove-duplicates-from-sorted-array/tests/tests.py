# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    # Returns the first k elements, which is all the problem checks.
    def solve(nums):
        k = Solution().removeDuplicates(nums)
        return nums[:k]

    expect_eq(solve([1, 1, 2]), [1, 2], "example 1")
    expect_eq(solve([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]), [0, 1, 2, 3, 4], "example 2")
    expect_eq(solve([5]), [5], "single element")
    expect_eq(solve([-100, -100, -100]), [-100], "all equal")
    expect_eq(solve([-1, 0, 100]), [-1, 0, 100], "already unique")
