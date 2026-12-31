class Solution:
    def rearrangeArray(self, nums: list[int]) -> list[int]:
        positives = [x for x in nums if x > 0]
        negatives = [x for x in nums if x < 0]
        result = []
        for p, q in zip(positives, negatives):
            result += [p, q]
        return result
