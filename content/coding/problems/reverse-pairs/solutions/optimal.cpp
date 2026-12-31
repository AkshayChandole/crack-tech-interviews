class Solution {
public:
    int reversePairs(vector<int>& nums) {
        vector<int> buffer(nums.size());
        return (int)sortAndCount(nums, buffer, 0, (int)nums.size() - 1);
    }

private:
    long long sortAndCount(vector<int>& a, vector<int>& buffer, int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long long count = sortAndCount(a, buffer, lo, mid) +
                          sortAndCount(a, buffer, mid + 1, hi);

        // Count crossing pairs before merging; j only moves forward.
        int j = mid + 1;
        for (int i = lo; i <= mid; i++) {
            while (j <= hi && (long long)a[i] > 2LL * a[j]) j++;
            count += j - (mid + 1);
        }

        // Standard merge.
        int i = lo, k = lo;
        j = mid + 1;
        while (i <= mid && j <= hi) buffer[k++] = a[i] <= a[j] ? a[i++] : a[j++];
        while (i <= mid) buffer[k++] = a[i++];
        while (j <= hi) buffer[k++] = a[j++];
        copy(buffer.begin() + lo, buffer.begin() + hi + 1, a.begin() + lo);
        return count;
    }
};
