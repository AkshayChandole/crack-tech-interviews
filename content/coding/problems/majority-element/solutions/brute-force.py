class Solution:
    def majorityElement(self, nums: list[int]) -> int:
        n = len(nums)
        for x in nums:
            count = 0
            for y in nums:
                if y == x:
                    count += 1
            if count > n // 2:
                return x
        return -1  # Unreachable: a majority always exists.
