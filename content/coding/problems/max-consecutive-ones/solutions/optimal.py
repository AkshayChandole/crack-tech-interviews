class Solution:
    def findMaxConsecutiveOnes(self, nums: list[int]) -> int:
        current = best = 0
        for x in nums:
            if x == 1:
                current += 1
                best = max(best, current)
            else:
                current = 0  # A 0 ends the run.
        return best
