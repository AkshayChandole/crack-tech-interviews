class Solution:
    def maxSubArrayLen(self, nums: list[int], k: int) -> int:
        n, longest = len(nums), 0
        for i in range(n):
            total = 0
            for j in range(i, n):
                total += nums[j]
                if total == k:
                    longest = max(longest, j - i + 1)
        return longest
