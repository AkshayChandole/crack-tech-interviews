class Solution {
public:
    vector<int> sortArray(vector<int>& nums) {
        vector<int> buffer(nums.size());  // One buffer, reused by every merge.
        mergeSort(nums, buffer, 0, (int)nums.size() - 1);
        return nums;
    }

private:
    void mergeSort(vector<int>& nums, vector<int>& buffer, int lo, int hi) {
        if (lo >= hi) return;  // One element is already sorted.
        int mid = lo + (hi - lo) / 2;
        mergeSort(nums, buffer, lo, mid);
        mergeSort(nums, buffer, mid + 1, hi);

        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            buffer[k++] = nums[i] <= nums[j] ? nums[i++] : nums[j++];  // <=: stable.
        }
        while (i <= mid) buffer[k++] = nums[i++];
        while (j <= hi) buffer[k++] = nums[j++];
        copy(buffer.begin() + lo, buffer.begin() + hi + 1, nums.begin() + lo);
    }
};
