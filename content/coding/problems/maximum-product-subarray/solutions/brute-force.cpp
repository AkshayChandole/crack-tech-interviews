class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int n = nums.size();
        long long best = LLONG_MIN;
        for (int i = 0; i < n; i++) {
            long long product = 1;
            for (int j = i; j < n; j++) {
                product *= nums[j];  // Product of nums[i..j].
                best = max(best, product);
                if (product == 0) break;  // Stays 0 from here on.
            }
        }
        return (int)best;
    }
};
