class Solution:
    def leaders(self, nums: list[int]) -> list[int]:
        result = []
        suffix_max = float("-inf")
        for x in reversed(nums):
            if x > suffix_max:
                result.append(x)
                suffix_max = x
        result.reverse()  # Collected right to left.
        return result
