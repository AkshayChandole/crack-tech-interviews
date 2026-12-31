class Solution:
    def majorityElement(self, nums: list[int]) -> list[int]:
        n = len(nums)
        result = []
        for x in nums:
            if x in result:
                continue
            count = 0
            for y in nums:
                if y == x:
                    count += 1
            if count > n // 3:
                result.append(x)
        return result
