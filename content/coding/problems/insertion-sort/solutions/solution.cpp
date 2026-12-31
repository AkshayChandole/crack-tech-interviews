class Solution {
public:
    void insertionSort(vector<int>& nums) {
        for (int i = 1; i < (int)nums.size(); i++) {
            int key = nums[i];  // Saved: the first shift overwrites nums[i].
            int j = i - 1;
            while (j >= 0 && nums[j] > key) {  // Bound check first.
                nums[j + 1] = nums[j];
                j--;
            }
            nums[j + 1] = key;
        }
    }
};
