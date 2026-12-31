class Solution:
    def subarraysWithXorK(self, nums: list[int], k: int) -> int:
        n, count = len(nums), 0
        for i in range(n):
            x = 0
            for j in range(i, n):
                x ^= nums[j]
                if x == k:
                    count += 1
        return count
