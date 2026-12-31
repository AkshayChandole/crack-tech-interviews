class Solution {
public:
    int largestElement(vector<int>& nums) {
        int best = nums[0];  // Not 0: every value may be negative.
        for (int x : nums) {
            if (x > best) {
                best = x;
            }
        }
        return best;
    }
};
