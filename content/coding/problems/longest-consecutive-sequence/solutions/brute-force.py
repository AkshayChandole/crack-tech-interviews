class Solution:
    def longestConsecutive(self, nums: list[int]) -> int:
        longest = 0
        for x in nums:
            length = 1
            while (x + length) in nums:  # Each check is a full scan of the list.
                length += 1
            longest = max(longest, length)
        return longest
