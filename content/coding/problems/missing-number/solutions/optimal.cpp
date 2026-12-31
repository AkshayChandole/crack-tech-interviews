class Solution {
public:
    int missingNumber(vector<int>& nums) {
        int n = nums.size();
        int result = n;  // Covers index n, which the loop doesn't reach.
        for (int i = 0; i < n; i++) {
            result ^= i ^ nums[i];  // Present numbers cancel in pairs.
        }
        return result;
    }
};
