class Solution {
public:
    long long countInversions(vector<int>& nums) {
        vector<int> a = nums, buffer(nums.size());  // Sort a copy.
        return sortAndCount(a, buffer, 0, (int)a.size() - 1);
    }

private:
    long long sortAndCount(vector<int>& a, vector<int>& buffer, int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long long count = sortAndCount(a, buffer, lo, mid) +
                          sortAndCount(a, buffer, mid + 1, hi);

        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) {  // Ties go left: equal values aren't inversions.
                buffer[k++] = a[i++];
            } else {
                count += mid - i + 1;  // a[j] is smaller than every a[i..mid].
                buffer[k++] = a[j++];
            }
        }
        while (i <= mid) buffer[k++] = a[i++];
        while (j <= hi) buffer[k++] = a[j++];
        copy(buffer.begin() + lo, buffer.begin() + hi + 1, a.begin() + lo);
        return count;
    }
};
