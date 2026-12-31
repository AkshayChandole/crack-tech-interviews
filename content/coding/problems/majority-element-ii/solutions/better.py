from collections import Counter


class Solution:
    def majorityElement(self, nums: list[int]) -> list[int]:
        n = len(nums)
        return [value for value, c in Counter(nums).items() if c > n // 3]
