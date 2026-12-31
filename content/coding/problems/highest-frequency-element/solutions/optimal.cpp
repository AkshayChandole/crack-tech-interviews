class Solution {
public:
    int mostFrequentElement(vector<int>& nums) {
        unordered_map<int, int> count;
        for (int x : nums) count[x]++;

        int best = nums[0], bestCount = 0;
        for (auto& [value, c] : count) {
            if (c > bestCount || (c == bestCount && value < best)) {
                best = value;  // More frequent, or equally frequent and smaller.
                bestCount = c;
            }
        }
        return best;
    }
};
