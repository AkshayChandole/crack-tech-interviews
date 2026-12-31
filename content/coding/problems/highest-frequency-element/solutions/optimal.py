from collections import Counter


class Solution:
    def mostFrequentElement(self, nums: list[int]) -> int:
        count = Counter(nums)
        best, best_count = nums[0], 0
        for value, c in count.items():
            if c > best_count or (c == best_count and value < best):
                best, best_count = value, c  # More frequent, or tied and smaller.
        return best
