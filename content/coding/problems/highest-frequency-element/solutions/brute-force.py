class Solution:
    def mostFrequentElement(self, nums: list[int]) -> int:
        best, best_count = nums[0], 0
        for x in nums:
            count = sum(1 for y in nums if y == x)
            if count > best_count or (count == best_count and x < best):
                best, best_count = x, count  # More frequent, or tied and smaller.
        return best
