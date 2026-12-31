class Solution {
public:
    void heapSort(vector<int>& nums) {
        int n = nums.size();
        // Build a max-heap from the last internal node up to the root.
        for (int i = n / 2 - 1; i >= 0; i--) siftDown(nums, i, n);
        // Move the maximum to the end, then repair the smaller heap.
        for (int end = n - 1; end > 0; end--) {
            swap(nums[0], nums[end]);
            siftDown(nums, 0, end);
        }
    }

private:
    // Pushes nums[i] down until both children are no larger; heap is [0, size).
    void siftDown(vector<int>& nums, int i, int size) {
        while (2 * i + 1 < size) {
            int child = 2 * i + 1;
            if (child + 1 < size && nums[child + 1] > nums[child]) child++;  // Larger child.
            if (nums[child] <= nums[i]) break;
            swap(nums[i], nums[child]);
            i = child;
        }
    }
};
