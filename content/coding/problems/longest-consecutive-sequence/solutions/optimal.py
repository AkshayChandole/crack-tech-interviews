class Solution:
    def longestConsecutive(self, nums: list[int]) -> int:
        seen = set(nums)
        longest = 0
        for x in seen:
            if x - 1 in seen:
                continue  # Not a run start: another walk covers it.
            length = 1
            while x + length in seen:
                length += 1
            longest = max(longest, length)
        return longest
