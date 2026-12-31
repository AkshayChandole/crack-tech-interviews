class Solution:
    def sortColors(self, nums: list[int]) -> None:
        # [0, low) holds 0s, [low, mid) holds 1s, (high, n) holds 2s.
        low, mid, high = 0, 0, len(nums) - 1
        while mid <= high:
            if nums[mid] == 0:
                nums[low], nums[mid] = nums[mid], nums[low]
                low += 1
                mid += 1
            elif nums[mid] == 1:
                mid += 1
            else:
                nums[mid], nums[high] = nums[high], nums[mid]
                high -= 1  # Don't advance mid: the swapped-in value is unchecked.
