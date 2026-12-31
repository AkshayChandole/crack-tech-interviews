class Solution:
    def maxProduct(self, nums: list[int]) -> int:
        n, best = len(nums), float("-inf")
        for i in range(n):
            product = 1
            for j in range(i, n):
                product *= nums[j]  # Product of nums[i..j].
                best = max(best, product)
                if product == 0:
                    break  # Stays 0 from here on.
        return best
