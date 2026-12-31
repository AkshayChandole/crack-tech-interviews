class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        current, best = 0, nums[0]  # Not 0: every value may be negative.
        for x in nums:
            current = max(current, 0) + x  # Drop a negative prefix.
            best = max(best, current)
        return best
