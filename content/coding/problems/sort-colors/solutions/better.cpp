class Solution {
public:
    void sortColors(vector<int>& nums) {
        int count[3] = {0, 0, 0};
        for (int x : nums) count[x]++;
        int i = 0;
        for (int value = 0; value < 3; value++) {
            for (int k = 0; k < count[value]; k++) nums[i++] = value;
        }
    }
};
