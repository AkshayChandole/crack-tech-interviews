class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int maxHere = nums[0], minHere = nums[0], best = nums[0];
        for (int i = 1; i < (int)nums.size(); i++) {
            int x = nums[i];
            int a = x * maxHere, b = x * minHere;  // Use the previous values.
            maxHere = max({x, a, b});
            minHere = min({x, a, b});  // A negative x swaps the roles.
            best = max(best, maxHere);
        }
        return best;
    }
};
