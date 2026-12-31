class Solution {
public:
    int missingNumber(vector<int>& nums) {
        int n = nums.size();
        vector<bool> seen(n + 1, false);
        for (int x : nums) {
            seen[x] = true;
        }
        for (int i = 0; i <= n; i++) {
            if (!seen[i]) return i;
        }
        return -1;  // Unreachable.
    }
};
