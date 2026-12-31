class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> seen(nums.begin(), nums.end());
        int longest = 0;
        for (int x : seen) {
            if (seen.count(x - 1)) continue;  // Not a run start: another walk covers it.
            int length = 1;
            while (seen.count(x + length)) length++;
            longest = max(longest, length);
        }
        return longest;
    }
};
