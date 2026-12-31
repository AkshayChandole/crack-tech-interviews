class Solution:
    def moveZeroes(self, nums: list[int]) -> None:
        w = 0  # Next position for a non-zero element.
        for r in range(len(nums)):
            if nums[r] != 0:
                nums[w], nums[r] = nums[r], nums[w]
                w += 1
