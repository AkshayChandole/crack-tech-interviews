class Solution {
public:
    int maxSubArrayLen(vector<int>& nums, int k) {
        int n = nums.size(), longest = 0;
        for (int i = 0; i < n; i++) {
            long long sum = 0;  // Can exceed 32 bits.
            for (int j = i; j < n; j++) {
                sum += nums[j];
                if (sum == k) longest = max(longest, j - i + 1);
            }
        }
        return longest;
    }
};
