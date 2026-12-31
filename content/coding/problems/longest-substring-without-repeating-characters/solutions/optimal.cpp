class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        // Last index where each ASCII character appeared, or -1.
        vector<int> last(128, -1);
        int left = 0, best = 0;
        for (int right = 0; right < (int)s.size(); right++) {
            unsigned char c = s[right];
            // Jump past the previous copy, but never move left backwards.
            left = max(left, last[c] + 1);
            last[c] = right;
            best = max(best, right - left + 1);
        }
        return best;
    }
};
