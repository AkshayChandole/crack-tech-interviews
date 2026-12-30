class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        # The window s[left..right] never contains a repeated character.
        window: set[str] = set()
        left = best = 0
        for right, char in enumerate(s):
            # Shrink from the left until char is no longer in the window.
            while char in window:
                window.remove(s[left])
                left += 1
            window.add(char)
            best = max(best, right - left + 1)
        return best
