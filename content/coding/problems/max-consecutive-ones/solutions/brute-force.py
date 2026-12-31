class Solution:
    def findMaxConsecutiveOnes(self, nums: list[int]) -> int:
        n, best = len(nums), 0
        for i in range(n):
            j = i
            while j < n and nums[j] == 1:
                j += 1
            best = max(best, j - i)  # Run of 1s starting at i.
        return best
