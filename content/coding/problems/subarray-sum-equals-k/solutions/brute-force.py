class Solution:
    def subarraySum(self, nums: list[int], k: int) -> int:
        n, count = len(nums), 0
        for i in range(n):
            total = 0
            for j in range(i, n):
                total += nums[j]
                if total == k:
                    count += 1
        return count
