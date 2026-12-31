class Solution:
    def findErrorNums(self, nums: list[int]) -> list[int]:
        duplicate = missing = -1
        for v in range(1, len(nums) + 1):
            count = nums.count(v)
            if count == 2:
                duplicate = v
            elif count == 0:
                missing = v
        return [duplicate, missing]
