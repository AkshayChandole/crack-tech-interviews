class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        int n = s.size();
        int best = 0;
        for (int i = 0; i < n; i++) {
            // Grow a substring from i until a character repeats.
            unordered_set<char> seen;
            for (int j = i; j < n && !seen.count(s[j]); j++) {
                seen.insert(s[j]);
                best = max(best, j - i + 1);
            }
        }
        return best;
    }
};
