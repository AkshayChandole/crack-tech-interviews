class Solution:
    def bubbleSort(self, nums: list[int]) -> None:
        for end in range(len(nums) - 1, 0, -1):
            swapped = False
            for j in range(end):
                if nums[j] > nums[j + 1]:  # Only >: keeps equal values in order.
                    nums[j], nums[j + 1] = nums[j + 1], nums[j]
                    swapped = True
            if not swapped:
                break  # No swaps: already sorted.
