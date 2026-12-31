class Solution {
public:
    int missingNumber(vector<int>& nums) {
        int n = nums.size();
        for (int candidate = 0; candidate <= n; candidate++) {
            bool found = false;
            for (int x : nums) {
                if (x == candidate) {
                    found = true;
                    break;
                }
            }
            if (!found) return candidate;
        }
        return -1;  // Unreachable: exactly one number is missing.
    }
};
