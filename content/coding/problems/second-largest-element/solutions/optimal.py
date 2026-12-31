class Solution:
    def secondLargest(self, nums: list[int]) -> int:
        largest = second = -1  # Values are non-negative.
        for x in nums:
            if x > largest:
                second = largest  # Demote the old largest first.
                largest = x
            elif largest > x > second:
                second = x
        return second
