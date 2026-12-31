class Solution:
    def longestConsecutive(self, nums: list[int]) -> int:
        if not nums:
            return 0
        nums.sort()

        current = longest = 1
        for i in range(1, len(nums)):
            if nums[i] == nums[i - 1]:
                continue  # Duplicate: neither extend nor reset.
            current = current + 1 if nums[i] == nums[i - 1] + 1 else 1
            longest = max(longest, current)
        return longest
