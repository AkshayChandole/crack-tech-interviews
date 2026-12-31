class Solution:
    def rotate(self, nums: list[int], k: int) -> None:
        n = len(nums)
        k %= n
        rotated = [0] * n
        for i in range(n):
            rotated[(i + k) % n] = nums[i]  # Straight to its destination.
        nums[:] = rotated  # Change the caller's list, not a local name.
