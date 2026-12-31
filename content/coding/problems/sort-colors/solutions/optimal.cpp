class Solution {
public:
    void sortColors(vector<int>& nums) {
        // [0, low) holds 0s, [low, mid) holds 1s, (high, n) holds 2s.
        int low = 0, mid = 0, high = (int)nums.size() - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                swap(nums[low++], nums[mid++]);
            } else if (nums[mid] == 1) {
                mid++;
            } else {
                swap(nums[mid], nums[high--]);  // Don't advance mid: unchecked value.
            }
        }
    }
};
