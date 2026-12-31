from collections import Counter


class Solution:
    def sumHighestAndLowestFrequency(self, nums: list[int]) -> int:
        counts = Counter(nums).values()  # Final only after the whole array is read.
        return max(counts) + min(counts)
