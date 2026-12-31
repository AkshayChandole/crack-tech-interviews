class Solution {
public:
    bool isSorted(vector<int>& nums) {
        for (int i = 1; i < (int)nums.size(); i++) {
            if (nums[i] < nums[i - 1]) {
                return false;  // A step down: not sorted.
            }
        }
        return true;
    }
};
