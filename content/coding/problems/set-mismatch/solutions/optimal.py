class Solution:
    def findErrorNums(self, nums: list[int]) -> list[int]:
        n = len(nums)
        diff = sum(nums) - n * (n + 1) // 2  # x - y
        square_diff = sum(x * x for x in nums) - n * (n + 1) * (2 * n + 1) // 6  # x² - y²
        total = square_diff // diff  # x + y
        return [(total + diff) // 2, (total - diff) // 2]
