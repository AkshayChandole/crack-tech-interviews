class Solution:
    def reverseArray(self, nums: list[int]) -> None:
        n = len(nums)
        reversed_nums = [nums[n - 1 - i] for i in range(n)]
        nums[:] = reversed_nums  # Copy the buffer back into the same list.
