class Solution:
    def removeDuplicates(self, nums: list[int]) -> int:
        unique = sorted(set(nums))  # A set drops repeats but forgets order.
        nums[: len(unique)] = unique
        return len(unique)
