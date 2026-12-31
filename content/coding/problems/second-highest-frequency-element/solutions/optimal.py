from collections import Counter


class Solution:
    def secondMostFrequentElement(self, nums: list[int]) -> int:
        count = Counter(nums)
        max_count = max(count.values())

        answer, second_count = -1, 0
        for value, c in count.items():
            if c < max_count and (c > second_count or (c == second_count and value < answer)):
                answer, second_count = value, c  # Best value among counts below the maximum.
        return answer
