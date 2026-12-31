class Solution {
public:
    int findMaxConsecutiveOnes(vector<int>& nums) {
        int n = nums.size(), best = 0;
        for (int i = 0; i < n; i++) {
            int j = i;
            while (j < n && nums[j] == 1) {
                j++;
            }
            best = max(best, j - i);  // Run of 1s starting at i.
        }
        return best;
    }
};
