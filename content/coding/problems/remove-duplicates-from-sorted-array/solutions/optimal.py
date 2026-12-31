class Solution:
    def removeDuplicates(self, nums: list[int]) -> int:
        k = 1  # nums[0..k-1] holds the unique values so far.
        for i in range(1, len(nums)):
            if nums[i] != nums[k - 1]:
                nums[k] = nums[i]
                k += 1
        return k
