class Solution:
    def linearSearch(self, nums: list[int], target: int) -> int:
        for i, x in enumerate(nums):
            if x == target:
                return i  # First occurrence: stop here.
        return -1
