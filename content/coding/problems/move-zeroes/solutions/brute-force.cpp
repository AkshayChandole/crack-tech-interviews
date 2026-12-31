class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        vector<int> kept;
        for (int x : nums) {
            if (x != 0) kept.push_back(x);
        }
        for (int i = 0; i < (int)nums.size(); i++) {
            nums[i] = i < (int)kept.size() ? kept[i] : 0;
        }
    }
};
