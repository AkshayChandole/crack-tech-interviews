class Solution:
    def missingNumber(self, nums: list[int]) -> int:
        n = len(nums)
        for candidate in range(n + 1):
            found = False
            for x in nums:
                if x == candidate:
                    found = True
                    break
            if not found:
                return candidate
        return -1  # Unreachable: exactly one number is missing.
