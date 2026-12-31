class Solution:
    def nextPermutation(self, nums: list[int]) -> None:
        n = len(nums)
        # Pivot: the rightmost element smaller than its right neighbor.
        i = n - 2
        while i >= 0 and nums[i] >= nums[i + 1]:
            i -= 1

        if i >= 0:
            # The suffix is non-increasing, so the rightmost larger element
            # is the smallest one larger than the pivot.
            j = n - 1
            while nums[j] <= nums[i]:
                j -= 1
            nums[i], nums[j] = nums[j], nums[i]
        nums[i + 1 :] = reversed(nums[i + 1 :])  # Smallest suffix.
