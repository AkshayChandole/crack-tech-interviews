class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        set<int> unique(nums.begin(), nums.end());  // Sorted, no repeats.
        int k = 0;
        for (int value : unique) {
            nums[k++] = value;
        }
        return k;
    }
};
