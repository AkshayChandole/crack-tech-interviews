class Solution:
    def sumHighestAndLowestFrequency(self, nums: list[int]) -> int:
        highest, lowest = 0, len(nums)
        for x in nums:
            count = sum(1 for y in nums if y == x)
            highest = max(highest, count)
            lowest = min(lowest, count)
        return highest + lowest
