from collections import defaultdict


class Solution:
    def subarraysWithXorK(self, nums: list[int], k: int) -> int:
        seen = defaultdict(int)
        seen[0] = 1  # The empty prefix.
        prefix = count = 0
        for x in nums:
            prefix ^= x
            count += seen.get(prefix ^ k, 0)  # earlier ^ prefix == k  ⇔  earlier == prefix ^ k
            seen[prefix] += 1
        return count
