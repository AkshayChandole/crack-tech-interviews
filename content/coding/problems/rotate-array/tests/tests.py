# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums, k):
        Solution().rotate(nums, k)
        return nums

    expect_eq(solve([1, 2, 3, 4, 5, 6, 7], 3), [5, 6, 7, 1, 2, 3, 4], "example 1")
    expect_eq(solve([-1, -100, 3, 99], 2), [3, 99, -1, -100], "example 2")
    expect_eq(solve([1, 2], 5), [2, 1], "k larger than n")
    expect_eq(solve([1, 2, 3], 0), [1, 2, 3], "k is zero")
    expect_eq(solve([1, 2, 3], 3), [1, 2, 3], "k equals n")
    expect_eq(solve([9], 4), [9], "single element")
    expect_eq(solve([-(2**31), 2**31 - 1], 1), [2**31 - 1, -(2**31)], "extreme values")
    large = list(range(2000))
    expected = [0] * 2000
    for i in range(2000):
        expected[(i + 700) % 2000] = i
    expect_eq(solve(large, 700), expected, "large input")
