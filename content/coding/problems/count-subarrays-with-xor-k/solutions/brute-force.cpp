class Solution {
public:
    long long subarraysWithXorK(vector<int>& nums, int k) {
        int n = nums.size();
        long long count = 0;  // Can exceed 32 bits.
        for (int i = 0; i < n; i++) {
            int x = 0;
            for (int j = i; j < n; j++) {
                x ^= nums[j];
                if (x == k) count++;
            }
        }
        return count;
    }
};
