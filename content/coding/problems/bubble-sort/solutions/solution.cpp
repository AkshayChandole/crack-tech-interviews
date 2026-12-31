class Solution {
public:
    void bubbleSort(vector<int>& nums) {
        for (int end = (int)nums.size() - 1; end > 0; end--) {
            bool swapped = false;
            for (int j = 0; j < end; j++) {
                if (nums[j] > nums[j + 1]) {  // Only >: keeps equal values in order.
                    swap(nums[j], nums[j + 1]);
                    swapped = true;
                }
            }
            if (!swapped) break;  // No swaps: already sorted.
        }
    }
};
