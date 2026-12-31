class Solution:
    def leaders(self, nums: list[int]) -> list[int]:
        n = len(nums)
        result = []
        for i in range(n):
            if all(nums[i] > nums[j] for j in range(i + 1, n)):
                result.append(nums[i])
        return result
