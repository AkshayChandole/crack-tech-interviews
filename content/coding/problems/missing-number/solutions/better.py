class Solution:
    def missingNumber(self, nums: list[int]) -> int:
        n = len(nums)
        seen = [False] * (n + 1)
        for x in nums:
            seen[x] = True
        for i in range(n + 1):
            if not seen[i]:
                return i
        return -1  # Unreachable.
