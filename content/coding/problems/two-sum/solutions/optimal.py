class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        # Value -> index of every number seen so far.
        seen: dict[int, int] = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in seen:
                return [seen[complement], i]
            seen[num] = i
        return []  # Unreachable: exactly one answer is guaranteed.
