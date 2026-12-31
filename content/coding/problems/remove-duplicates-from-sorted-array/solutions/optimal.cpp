class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int k = 1;  // nums[0..k-1] holds the unique values so far.
        for (int i = 1; i < (int)nums.size(); i++) {
            if (nums[i] != nums[k - 1]) {
                nums[k++] = nums[i];
            }
        }
        return k;
    }
};
