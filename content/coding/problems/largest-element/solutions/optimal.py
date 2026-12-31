class Solution:
    def largestElement(self, nums: list[int]) -> int:
        best = nums[0]  # Not 0: every value may be negative.
        for x in nums:
            if x > best:
                best = x
        return best
