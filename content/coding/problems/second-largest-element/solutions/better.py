class Solution:
    def secondLargest(self, nums: list[int]) -> int:
        largest = max(nums)
        second = -1
        for x in nums:
            if largest > x > second:
                second = x
        return second
