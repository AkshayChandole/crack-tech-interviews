class Solution {
public:
    void quickSort(vector<int>& nums) {
        quickSort(nums, 0, (int)nums.size() - 1);
    }

private:
    mt19937 rng{12345};

    void quickSort(vector<int>& nums, int lo, int hi) {
        if (lo >= hi) return;
        int p = partition(nums, lo, hi);
        quickSort(nums, lo, p - 1);  // The pivot at p is already in place.
        quickSort(nums, p + 1, hi);
    }

    int partition(vector<int>& nums, int lo, int hi) {
        int randomIndex = lo + (int)(rng() % (hi - lo + 1));
        swap(nums[randomIndex], nums[hi]);  // Random pivot, parked at the end.
        int pivot = nums[hi], store = lo;
        for (int i = lo; i < hi; i++) {
            if (nums[i] < pivot) swap(nums[i], nums[store++]);
        }
        swap(nums[store], nums[hi]);  // Pivot into its final position.
        return store;
    }
};
