class Solution {
public:
    int linearSearch(vector<int>& nums, int target) {
        for (int i = 0; i < (int)nums.size(); i++) {
            if (nums[i] == target) {
                return i;  // First occurrence: stop here.
            }
        }
        return -1;
    }
};
