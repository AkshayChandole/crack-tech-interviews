class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int w = 0;  // Next position for a non-zero element.
        for (int r = 0; r < (int)nums.size(); r++) {
            if (nums[r] != 0) {
                swap(nums[w], nums[r]);
                w++;
            }
        }
    }
};
