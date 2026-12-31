class Solution:
    def rotate(self, nums: list[int], k: int) -> None:
        n = len(nums)
        k %= n
        for _ in range(k):
            last = nums[n - 1]
            for i in range(n - 1, 0, -1):
                nums[i] = nums[i - 1]  # Shift right by one.
            nums[0] = last
