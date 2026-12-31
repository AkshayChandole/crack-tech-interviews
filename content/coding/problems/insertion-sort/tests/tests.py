# Shared by every Python approach; see scripts/test-solutions.mjs.
import random


def run(Solution, expect_eq):
    def solve(nums):
        Solution().insertionSort(nums)
        return nums

    expect_eq(solve([5, 2, 9, 1, 5, 6]), [1, 2, 5, 5, 6, 9], "example 1")
    expect_eq(solve([3, -1, 0, -1]), [-1, -1, 0, 3], "negatives and duplicates")
    expect_eq(solve([1, 2, 3, 4]), [1, 2, 3, 4], "already sorted")
    expect_eq(solve([4, 3, 2, 1]), [1, 2, 3, 4], "reversed")
    expect_eq(solve([7]), [7], "single element")
    expect_eq(solve([]), [], "empty")
    expect_eq(solve([2, 2, 2]), [2, 2, 2], "all equal")
    expect_eq(solve([2**31 - 1, -(2**31), 0]), [-(2**31), 0, 2**31 - 1], "extremes")

    rng = random.Random(42)  # Fixed seed: the same "random" arrays every run.
    for trial in range(30):
        nums = [rng.randint(-1000, 1000) for _ in range(rng.randrange(300))]
        expect_eq(solve(nums[:]), sorted(nums), f"random array {trial}")
