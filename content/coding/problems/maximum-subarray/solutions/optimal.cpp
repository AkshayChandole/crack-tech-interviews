class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int current = 0, best = nums[0];  // Not 0: every value may be negative.
        for (int x : nums) {
            current = max(current, 0) + x;  // Drop a negative prefix.
            best = max(best, current);
        }
        return best;
    }
};
