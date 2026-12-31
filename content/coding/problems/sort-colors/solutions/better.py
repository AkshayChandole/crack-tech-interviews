class Solution:
    def sortColors(self, nums: list[int]) -> None:
        count = [0, 0, 0]
        for x in nums:
            count[x] += 1
        nums[:] = [0] * count[0] + [1] * count[1] + [2] * count[2]
