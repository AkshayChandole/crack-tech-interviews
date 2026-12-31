class Solution {
public:
    long long arraySum(vector<int>& nums) {
        long long total = 0;  // 64-bit: the sum can exceed INT_MAX.
        for (int x : nums) {
            total += x;
        }
        return total;
    }
};
