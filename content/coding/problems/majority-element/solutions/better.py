class Solution:
    def majorityElement(self, nums: list[int]) -> int:
        n = len(nums)
        count: dict[int, int] = {}
        for x in nums:
            count[x] = count.get(x, 0) + 1
            if count[x] > n // 2:
                return x
        return -1  # Unreachable.
