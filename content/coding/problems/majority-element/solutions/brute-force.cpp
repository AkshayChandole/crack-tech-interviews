class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int n = nums.size();
        for (int x : nums) {
            int count = 0;
            for (int y : nums) {
                if (y == x) count++;
            }
            if (count > n / 2) return x;
        }
        return -1;  // Unreachable: a majority always exists.
    }
};
