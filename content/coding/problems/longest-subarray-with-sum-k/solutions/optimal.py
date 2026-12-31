class Solution:
    def maxSubArrayLen(self, nums: list[int], k: int) -> int:
        first = {0: -1}  # Empty prefix before index 0.
        prefix = longest = 0
        for j, x in enumerate(nums):
            prefix += x
            if prefix - k in first:
                longest = max(longest, j - first[prefix - k])
            first.setdefault(prefix, j)  # Keeps the earliest index: no overwrite.
        return longest
