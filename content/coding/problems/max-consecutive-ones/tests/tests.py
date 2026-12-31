# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().findMaxConsecutiveOnes(nums)

    expect_eq(solve([1, 1, 0, 1, 1, 1]), 3, "run at the end")
    expect_eq(solve([1, 0, 1, 1, 0, 1]), 2, "run in the middle")
    expect_eq(solve([0, 0]), 0, "no ones")
    expect_eq(solve([1]), 1, "single one")
    large = [1] * 5000
    large[2500] = 0
    expect_eq(solve(large), 2500, "large input")
