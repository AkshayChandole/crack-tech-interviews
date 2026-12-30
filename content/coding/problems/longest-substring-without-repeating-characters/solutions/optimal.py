class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        # Last index where each character appeared.
        last: dict[str, int] = {}
        left = best = 0
        for right, char in enumerate(s):
            # Jump past the previous copy, but never move left backwards.
            if char in last:
                left = max(left, last[char] + 1)
            last[char] = right
            best = max(best, right - left + 1)
        return best
