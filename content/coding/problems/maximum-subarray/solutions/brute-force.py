class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        n, best = len(nums), float("-inf")
        for i in range(n):
            total = 0
            for j in range(i, n):
                total += nums[j]  # Sum of nums[i..j].
                best = max(best, total)
        return best
