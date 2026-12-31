# Shared by every Python approach; see scripts/test-solutions.mjs.


def run(Solution, expect_eq):
    def solve(nums):
        return Solution().majorityElement(nums)

    expect_eq(solve([3, 2, 3]), 3, "example 1")
    expect_eq(solve([2, 2, 1, 1, 1, 2, 2]), 2, "example 2")
    expect_eq(solve([7]), 7, "single element")
    expect_eq(solve([-(10**9), 5, -(10**9)]), -(10**9), "negative majority")
    expect_eq(solve([1, 2, 3, 4, 9, 9, 9, 9, 9]), 9, "majority at the end")
    large = [4 if i % 2 == 0 else i for i in range(2000)] + [4]
    expect_eq(solve(large), 4, "alternating")
