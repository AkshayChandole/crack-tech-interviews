class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        // The window s[left..right] never contains a repeated character.
        unordered_set<char> window;
        int left = 0, best = 0;
        for (int right = 0; right < (int)s.size(); right++) {
            // Shrink from the left until s[right] is no longer in the window.
            while (window.count(s[right])) {
                window.erase(s[left]);
                left++;
            }
            window.insert(s[right]);
            best = max(best, right - left + 1);
        }
        return best;
    }
};
