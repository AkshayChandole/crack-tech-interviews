class Solution:
    def missingNumber(self, nums: list[int]) -> int:
        result = len(nums)  # Covers index n, which the loop doesn't reach.
        for i, x in enumerate(nums):
            result ^= i ^ x  # Present numbers cancel in pairs.
        return result
