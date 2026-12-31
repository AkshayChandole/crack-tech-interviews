from collections import defaultdict


class Solution:
    def subarraySum(self, nums: list[int], k: int) -> int:
        seen = defaultdict(int)
        seen[0] = 1  # The empty prefix.
        prefix = count = 0
        for x in nums:
            prefix += x
            count += seen.get(prefix - k, 0)  # Look up before recording.
            seen[prefix] += 1
        return count
