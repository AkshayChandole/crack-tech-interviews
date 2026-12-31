class Solution:
    def secondMostFrequentElement(self, nums: list[int]) -> int:
        def count_of(value: int) -> int:
            return sum(1 for y in nums if y == value)

        max_count = max(count_of(x) for x in nums)

        answer, second_count = -1, 0
        for x in nums:
            c = count_of(x)
            if c < max_count and (c > second_count or (c == second_count and x < answer)):
                answer, second_count = x, c  # Best value among counts below the maximum.
        return answer
