class Solution:
    def findErrorNums(self, nums: list[int]) -> list[int]:
        n = len(nums)
        count = [0] * (n + 1)
        for x in nums:
            count[x] += 1
        duplicate = missing = -1
        for v in range(1, n + 1):
            if count[v] == 2:
                duplicate = v
            elif count[v] == 0:
                missing = v
        return [duplicate, missing]
