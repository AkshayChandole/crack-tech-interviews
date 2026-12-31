# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums1, m, nums2, n):
        Solution().merge(nums1, m, nums2, n)
        return nums1

    expect_eq(solve([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3), [1, 2, 2, 3, 5, 6], "example 1")
    expect_eq(solve([0], 0, [1], 1), [1], "empty nums1")
    expect_eq(solve([1], 1, [], 0), [1], "empty nums2")
    expect_eq(solve([4, 5, 6, 0, 0, 0], 3, [1, 2, 3], 3), [1, 2, 3, 4, 5, 6], "nums2 all smaller")
    expect_eq(
        solve([-(10**9), 0, 0], 1, [-(10**9), 10**9], 2),
        [-(10**9), -(10**9), 10**9],
        "extremes",
    )
