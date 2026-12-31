class Solution:
    def maxProduct(self, nums: list[int]) -> int:
        max_here = min_here = best = nums[0]
        for x in nums[1:]:
            candidates = (x, x * max_here, x * min_here)  # Previous values.
            max_here = max(candidates)
            min_here = min(candidates)  # A negative x swaps the roles.
            best = max(best, max_here)
        return best
