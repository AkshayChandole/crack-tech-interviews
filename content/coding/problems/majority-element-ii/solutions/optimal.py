class Solution:
    def majorityElement(self, nums: list[int]) -> list[int]:
        cand1 = cand2 = None
        count1 = count2 = 0
        for x in nums:
            # Check matches before empty slots, so one value can't take both.
            if count1 > 0 and x == cand1:
                count1 += 1
            elif count2 > 0 and x == cand2:
                count2 += 1
            elif count1 == 0:
                cand1, count1 = x, 1
            elif count2 == 0:
                cand2, count2 = x, 1
            else:
                count1 -= 1  # Cancel three different values.
                count2 -= 1

        # Candidates aren't guaranteed to qualify: count them again.
        n = len(nums)
        result = []
        for cand, alive in ((cand1, count1 > 0), (cand2, count2 > 0)):
            if alive and nums.count(cand) > n // 3:
                result.append(cand)
        return result
