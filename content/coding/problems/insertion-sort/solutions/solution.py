class Solution:
    def insertionSort(self, nums: list[int]) -> None:
        for i in range(1, len(nums)):
            key = nums[i]  # Saved: the first shift overwrites nums[i].
            j = i - 1
            while j >= 0 and nums[j] > key:
                nums[j + 1] = nums[j]
                j -= 1
            nums[j + 1] = key
