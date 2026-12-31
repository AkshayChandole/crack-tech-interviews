class Solution:
    def secondLargest(self, nums: list[int]) -> int:
        ordered = sorted(nums)
        # Skip every copy of the largest value.
        for i in range(len(ordered) - 2, -1, -1):
            if ordered[i] != ordered[-1]:
                return ordered[i]
        return -1
