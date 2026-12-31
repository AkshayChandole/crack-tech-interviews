class Solution {
public:
    void nextPermutation(vector<int>& nums) {
        int n = nums.size();
        // Pivot: the rightmost element smaller than its right neighbor.
        int i = n - 2;
        while (i >= 0 && nums[i] >= nums[i + 1]) i--;

        if (i >= 0) {
            // The suffix is non-increasing, so the rightmost larger element
            // is the smallest one larger than the pivot.
            int j = n - 1;
            while (nums[j] <= nums[i]) j--;
            swap(nums[i], nums[j]);
        }
        reverse(nums.begin() + i + 1, nums.end());  // Smallest suffix.
    }
};
