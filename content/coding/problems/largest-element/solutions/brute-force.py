class Solution:
    def largestElement(self, nums: list[int]) -> int:
        return sorted(nums)[-1]  # sorted() returns a new list.
